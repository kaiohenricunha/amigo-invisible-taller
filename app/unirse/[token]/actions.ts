"use server";

import { redirect } from "next/navigation";
import { joinGroup } from "@/lib/participants";

export type JoinState = { error: string } | null;

export async function joinAction(_prev: JoinState, form: FormData): Promise<JoinState> {
  const res = await joinGroup(String(form.get("inviteToken") ?? ""), {
    name: String(form.get("name") ?? ""),
    wishlist: form.getAll("wish").map(String),
    dislikes: String(form.get("dislikes") ?? ""),
  });
  if ("error" in res) return res;
  redirect(`/yo/${res.token}`);
}
