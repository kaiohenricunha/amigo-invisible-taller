import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it, vi } from "vitest";

const db = new PGlite();
vi.mock("@/lib/db", () => ({
  query: async (text: string, params: unknown[] = []) => (await db.query(text, params)).rows,
}));

const { createGroup } = await import("@/lib/groups");
const { joinGroup, getParticipant, getOrganizerView, runDraw, getInvite } = await import("@/lib/participants");

beforeAll(async () => {
  await db.exec(readFileSync("db/schema.sql", "utf8"));
});

const newGroup = () => createGroup({ name: "Taller", budgetAmount: 15000, currency: "ARS", exchangeDate: "2026-12-23", organizerName: "Kaio" });

async function join(invite: string, name: string) {
  const res = await joinGroup(invite, { name, wishlist: [`libro de ${name}`, "", "mate"], dislikes: "medias" });
  if (!("token" in res)) throw new Error(res.error);
  return res.token;
}

describe("join, draw, reveal", () => {
  it("3 participants join, the draw runs, and each sees a different, valid match", async () => {
    const { inviteToken, adminToken } = await newGroup();
    const names = ["Ana", "Beto", "Caro"];
    const tokens = [];
    for (const n of names) tokens.push(await join(inviteToken, n));

    expect(await getOrganizerView(adminToken)).toEqual({ name: "Taller", organizerName: "Kaio", drawn: false, names });
    expect(await runDraw(adminToken)).toBeNull();
    expect((await getOrganizerView(adminToken))?.drawn).toBe(true);

    const views = await Promise.all(tokens.map(getParticipant));
    const receivers = views.map((v) => v.receiver_name);
    views.forEach((v, i) => {
      expect(v.name).toBe(names[i]);
      expect(v.receiver_name).not.toBe(v.name);
      expect(v.receiver_wishlist).toBe(`libro de ${v.receiver_name}\nmate`);
      expect(v.budget_amount).toBe("15000.00");
      expect(v.currency).toBe("ARS");
    });
    expect(new Set(receivers)).toEqual(new Set(names));
  });

  it("rejects duplicate names, case-insensitively", async () => {
    const { inviteToken } = await newGroup();
    await join(inviteToken, "Ana");
    const res = await joinGroup(inviteToken, { name: " ana ", wishlist: ["x"], dislikes: "" });
    expect("error" in res && res.error).toMatch("Ya hay alguien");
  });

  it("requires a name and at least one wish", async () => {
    const { inviteToken } = await newGroup();
    expect(await joinGroup(inviteToken, { name: " ", wishlist: ["x"], dislikes: "" })).toHaveProperty("error");
    expect(await joinGroup(inviteToken, { name: "Ana", wishlist: ["", " "], dislikes: "" })).toHaveProperty("error");
  });

  it("needs at least 3 people to draw", async () => {
    const { inviteToken, adminToken } = await newGroup();
    await join(inviteToken, "Ana");
    await join(inviteToken, "Beto");
    expect((await runDraw(adminToken))?.error).toMatch("al menos 3");
    expect((await getOrganizerView(adminToken))?.drawn).toBe(false);
  });

  it("blocks joins after the draw and never redraws", async () => {
    const { inviteToken, adminToken } = await newGroup();
    const tokens = [await join(inviteToken, "Ana"), await join(inviteToken, "Beto"), await join(inviteToken, "Caro")];
    await runDraw(adminToken);
    const before = await Promise.all(tokens.map(getParticipant));

    expect((await getInvite(inviteToken))?.drawn_at).toBeTruthy();
    const late = await joinGroup(inviteToken, { name: "Dani", wishlist: ["x"], dislikes: "" });
    expect("error" in late && late.error).toMatch("sorteo ya se hizo");

    expect((await runDraw(adminToken))?.error).toMatch("ya se hizo");
    expect(await Promise.all(tokens.map(getParticipant))).toEqual(before);
  });
});
