"use server";

import { getGiftIdeas, type GiftIdea } from "@/lib/ideas";

export async function ideasAction(token: string): Promise<{ ideas: GiftIdea[] } | { error: string }> {
  try {
    const ideas = await getGiftIdeas(token);
    return ideas ? { ideas } : { error: "Todavía no hay sorteo." };
  } catch {
    return { error: "No pudimos pensar ideas ahora. Probá de nuevo en un ratito." };
  }
}
