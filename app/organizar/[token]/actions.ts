"use server";

import { revalidatePath } from "next/cache";
import { runDraw } from "@/lib/participants";

export type DrawState = { error: string } | null;

export async function drawAction(_prev: DrawState, form: FormData): Promise<DrawState> {
  const adminToken = String(form.get("adminToken") ?? "");
  const res = await runDraw(adminToken);
  if (!res) revalidatePath(`/organizar/${adminToken}`);
  return res;
}
