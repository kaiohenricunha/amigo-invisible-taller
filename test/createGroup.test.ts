import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { es } from "@/lib/i18n/es";

const db = new PGlite();
vi.mock("@/lib/db", () => ({
  query: async (text: string, params: unknown[] = []) => (await db.query(text, params)).rows,
}));
vi.mock("@/lib/i18n/server", () => ({ getDict: async () => es }));

const { createGroupAction } = await import("@/app/crear/actions");

function form(fields: Record<string, string>) {
  const f = new FormData();
  for (const [k, v] of Object.entries(fields)) f.set(k, v);
  return f;
}

const valid = { name: "Taller 2026", budgetAmount: "15000", currency: "ARS", exchangeDate: "2026-12-23", organizerName: "Kaio" };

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
      "SELECT name, budget_amount, currency, exchange_date::text, organizer_name, drawn_at FROM groups WHERE invite_token = $1 AND admin_token = $2",
      [state.inviteToken, state.adminToken],
    );
    expect(rows).toEqual([
      {
        name: "Taller 2026",
        budget_amount: "15000.00",
        currency: "ARS",
        exchange_date: "2026-12-23",
        organizer_name: "Kaio",
        drawn_at: null,
      },
    ]);
  });

  it.each([
    [{ name: "  " }, es.errNameRequired],
    [{ budgetAmount: "0" }, es.errBudget],
    [{ currency: "EUR" }, es.errCurrency],
    [{ exchangeDate: "" }, es.errDate],
    [{ organizerName: "  " }, es.errOrganizer],
  ])("rejects invalid input %o without storing", async (override, message) => {
    const before = (await db.query("SELECT 1 FROM groups")).rows.length;
    const state = await createGroupAction(null, form({ ...valid, ...override }));
    expect(state && "error" in state && state.error).toBe(message);
    expect((await db.query("SELECT 1 FROM groups")).rows.length).toBe(before);
  });
});

describe("db/schema.sql", () => {
  it("adds organizer_name to a database created before the column existed", async () => {
    const old = new PGlite();
    // groups as WO-1 created it, with one existing row
    await old.exec(`
      CREATE TABLE groups (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        name text NOT NULL,
        budget_amount numeric(12, 2) NOT NULL CHECK (budget_amount > 0),
        currency text NOT NULL CHECK (currency IN ('ARS', 'USD', 'BRL')),
        exchange_date date NOT NULL,
        invite_token text NOT NULL UNIQUE,
        admin_token text NOT NULL UNIQUE,
        drawn_at timestamptz
      );
      INSERT INTO groups (name, budget_amount, currency, exchange_date, invite_token, admin_token)
      VALUES ('Viejo', 1000, 'ARS', '2026-12-23', 'i', 'a');
    `);
    await old.exec(readFileSync("db/schema.sql", "utf8"));
    await old.exec(readFileSync("db/schema.sql", "utf8")); // running it twice is safe

    expect((await old.query("SELECT name, organizer_name FROM groups")).rows).toEqual([
      { name: "Viejo", organizer_name: "" },
    ]);
  });
});
