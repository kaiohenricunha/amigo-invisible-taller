"use server";

import { getGiftIdeas, type GiftIdea } from "@/lib/ideas";
import { getDict, getLocale } from "@/lib/i18n/server";

export async function ideasAction(token: string): Promise<{ ideas: GiftIdea[] } | { error: string }> {
  const t = await getDict();
  try {
    const ideas = await getGiftIdeas(token, await getLocale());
    return ideas ? { ideas } : { error: t.errNoDraw };
  } catch {
    return { error: t.errIdeas };
  }
}
