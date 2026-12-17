import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, expect, it, vi } from "vitest";

const db = new PGlite();
vi.mock("@/lib/db", () => ({
  query: async (text: string, params: unknown[] = []) => (await db.query(text, params)).rows,
}));

const ideas = Array.from({ length: 5 }, (_, i) => ({ idea: `idea ${i}`, line: `frase ${i}` }));
const generateText = vi.fn(async (_opts: { prompt: string }) => ({ output: { ideas } }));
vi.mock("ai", async (orig) => ({ ...(await orig<typeof import("ai")>()), generateText }));

const { createGroup } = await import("@/lib/groups");
const { joinGroup, runDraw, getParticipant } = await import("@/lib/participants");
const { getGiftIdeas } = await import("@/lib/ideas");

beforeAll(async () => {
  await db.exec(readFileSync("db/schema.sql", "utf8"));
});

it("generates ideas only after the draw, from the recipient's lists, and caches them per participant", async () => {
  const { inviteToken, adminToken } = await createGroup({
    name: "Taller",
    budgetAmount: 15000,
    currency: "ARS",
    exchangeDate: "2026-12-23",
    organizerName: "Kaio",
  });
  const tokens: string[] = [];
  for (const name of ["Ana", "Beto", "Caro"]) {
    const res = await joinGroup(inviteToken, { name, wishlist: [`libro de ${name}`], dislikes: `odia ${name}` });
    if (!("token" in res)) throw new Error(res.error);
    tokens.push(res.token);
  }

  expect(await getGiftIdeas(tokens[0], "es")).toBeUndefined();
  expect(await runDraw(adminToken)).toBeNull();

  expect(await getGiftIdeas(tokens[0], "es")).toEqual(ideas);
  const receiver = (await getParticipant(tokens[0])).receiver_name;
  const prompt = generateText.mock.calls[0][0].prompt;
  expect(prompt).toContain(`libro de ${receiver}`);
  expect(prompt).toContain(`odia ${receiver}`);
  expect(prompt).toContain("15000 ARS");
  expect(prompt).toContain("rioplatense");

  // Cached ideas stay as they were made, even when the giver now reads in English.
  expect(await getGiftIdeas(tokens[0], "en")).toEqual(ideas);
  expect((await getParticipant(tokens[0])).gift_ideas).toEqual(ideas);
  expect(generateText).toHaveBeenCalledTimes(1);

  // Another giver reading in English gets ideas generated from an English prompt.
  await getGiftIdeas(tokens[1], "en");
  expect(generateText).toHaveBeenCalledTimes(2);
  expect(generateText.mock.calls[1][0].prompt).toContain("short, funny line in English");
  expect(generateText.mock.calls[1][0].prompt).toContain("15000 ARS");
});
