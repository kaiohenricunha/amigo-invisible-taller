"use server";

import { createGroup, validateGroup } from "@/lib/groups";
import { getDict } from "@/lib/i18n/server";

export type CreateState =
  | { error: string }
  | { inviteToken: string; adminToken: string }
  | null;

export async function createGroupAction(_prev: CreateState, form: FormData): Promise<CreateState> {
  const group = {
    name: String(form.get("name") ?? ""),
    budgetAmount: Number(form.get("budgetAmount")),
    currency: String(form.get("currency") ?? ""),
    exchangeDate: String(form.get("exchangeDate") ?? ""),
    organizerName: String(form.get("organizerName") ?? ""),
  };
  const error = validateGroup(group);
  if (error) return { error: (await getDict())[error] };
  return createGroup(group);
}
