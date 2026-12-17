import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it, vi } from "vitest";

const db = new PGlite();
vi.mock("@/lib/db", () => ({
  query: async (text: string, params: unknown[] = []) => (await db.query(text, params)).rows,
}));

const { createGroupAction } = await import("@/app/crear/actions");

function form(fields: Record<string, string>) {
  const f = new FormData();
  for (const [k, v] of Object.entries(fields)) f.set(k, v);
  return f;
}

const valid = { name: "Taller 2026", budgetAmount: "15000", currency: "ARS", exchangeDate: "2026-12-23" };

beforeAll(async () => {
  await db.exec(readFileSync("db/schema.sql", "utf8"));
});

describe("createGroupAction", () => {
  it("stores the group and returns both tokens", async () => {
    const state = await createGroupAction(null, form(valid));
    if (!state || !("inviteToken" in state)) throw new Error(`unexpected state ${JSON.stringify(state)}`);

    expect(state.inviteToken).toMatch(/^[\w-]{32}$/);
    expect(state.adminToken).toMatch(/^[\w-]{32}$/);
    expect(state.inviteToken).not.toBe(state.adminToken);

    const { rows } = await db.query<Record<string, unknown>>(
      "SELECT name, budget_amount, currency, exchange_date::text, drawn_at FROM groups WHERE invite_token = $1 AND admin_token = $2",
      [state.inviteToken, state.adminToken],
    );
    expect(rows).toEqual([
      { name: "Taller 2026", budget_amount: "15000.00", currency: "ARS", exchange_date: "2026-12-23", drawn_at: null },
    ]);
  });

  it.each([
    [{ name: "  " }, "nombre"],
    [{ budgetAmount: "0" }, "presupuesto"],
    [{ currency: "EUR" }, "moneda"],
    [{ exchangeDate: "" }, "fecha"],
  ])("rejects invalid input %o without storing", async (override, word) => {
    const before = (await db.query("SELECT 1 FROM groups")).rows.length;
    const state = await createGroupAction(null, form({ ...valid, ...override }));
    expect(state && "error" in state && state.error).toMatch(word);
    expect((await db.query("SELECT 1 FROM groups")).rows.length).toBe(before);
  });
});
