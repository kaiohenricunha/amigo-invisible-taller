"use server";

import { redirect } from "next/navigation";
import { fill } from "@/lib/i18n";
import { getDict } from "@/lib/i18n/server";
import { joinGroup } from "@/lib/participants";

export type JoinState = { error: string } | null;

export async function joinAction(_prev: JoinState, form: FormData): Promise<JoinState> {
  const name = String(form.get("name") ?? "");
  const res = await joinGroup(String(form.get("inviteToken") ?? ""), {
    name,
    wishlist: form.getAll("wish").map(String),
    dislikes: String(form.get("dislikes") ?? ""),
  });
  if ("error" in res) return { error: fill((await getDict())[res.error], { name: name.trim() }) };
  redirect(`/yo/${res.token}`);
}
