import { randomBytes } from "node:crypto";
import { query } from "./db";

export const CURRENCIES = ["ARS", "USD", "BRL"] as const;

export type NewGroup = {
  name: string;
  budgetAmount: number;
  currency: string;
  exchangeDate: string;
  organizerName: string;
};

export function newToken() {
  return randomBytes(24).toString("base64url");
}

export function validateGroup(g: NewGroup): string | null {
  if (!g.name.trim()) return "Poné un nombre para el grupo.";
  if (!(g.budgetAmount > 0)) return "El presupuesto tiene que ser mayor a 0.";
  if (!CURRENCIES.includes(g.currency as (typeof CURRENCIES)[number])) return "Elegí una moneda válida.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(g.exchangeDate)) return "Elegí la fecha del intercambio.";
  if (!g.organizerName.trim()) return "Poné tu nombre como organizador.";
  return null;
}

export async function createGroup(g: NewGroup) {
  const inviteToken = newToken();
  const adminToken = newToken();
  await query(
    `INSERT INTO groups (name, budget_amount, currency, exchange_date, invite_token, admin_token, organizer_name)
     VALUES ($1, $2, $3, $4, $5, $6, $7)`,
    [g.name.trim(), g.budgetAmount, g.currency, g.exchangeDate, inviteToken, adminToken, g.organizerName.trim()],
  );
  return { inviteToken, adminToken };
}
