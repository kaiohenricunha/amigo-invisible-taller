"use server";

import { revalidatePath } from "next/cache";
import { fill } from "@/lib/i18n";
import { getDict } from "@/lib/i18n/server";
import { MIN_PARTICIPANTS, runDraw } from "@/lib/participants";

export type DrawState = { error: string } | null;

export async function drawAction(_prev: DrawState, form: FormData): Promise<DrawState> {
  const adminToken = String(form.get("adminToken") ?? "");
  const res = await runDraw(adminToken);
  if (!res) {
    revalidatePath(`/organizar/${adminToken}`);
    return null;
  }
  return { error: fill((await getDict())[res.error], { n: MIN_PARTICIPANTS }) };
}
