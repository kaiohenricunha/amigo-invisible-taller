import { generateText, Output } from "ai";
import { z } from "zod";
import { query } from "./db";
import { dictionaries, fill, type Locale } from "./i18n";

export type GiftIdea = { idea: string; line: string };

const schema = z.object({
  ideas: z.array(z.object({ idea: z.string(), line: z.string() })).length(5),
});

// Ideas are generated once per giver (through Vercel AI Gateway), in the viewer's language, and cached in
// participants.gift_ideas: later views get the cached ideas in the language they were made in.
// Returns undefined when the token does not exist or the draw has not happened yet.
export async function getGiftIdeas(token: string, locale: Locale): Promise<GiftIdea[] | undefined> {
  const [row] = await query<{
    id: string;
    gift_ideas: GiftIdea[] | null;
    budget_amount: string;
    currency: string;
    wishlist: string;
    dislikes: string;
  }>(
    `SELECT p.id, p.gift_ideas, g.budget_amount, g.currency, r.wishlist, r.dislikes
     FROM participants p
     JOIN groups g ON g.id = p.group_id
     JOIN matches m ON m.giver_id = p.id
     JOIN participants r ON r.id = m.receiver_id
     WHERE p.token = $1`,
    [token],
  );
  if (!row) return undefined;
  if (row.gift_ideas) return row.gift_ideas;

  const t = dictionaries[locale];

  const { output } = await generateText({
    model: "openai/gpt-oss-120b",
    output: Output.object({ schema }),
    prompt: fill(t.ideasPrompt, {
      budget: Number(row.budget_amount),
      currency: row.currency,
      wishlist: row.wishlist,
      dislikes: row.dislikes || t.ideasNoDislikes,
    }),
  });

  // COALESCE keeps the first ideas stored if two requests race.
  const [saved] = await query<{ gift_ideas: GiftIdea[] }>(
    "UPDATE participants SET gift_ideas = COALESCE(gift_ideas, $2::text::jsonb) WHERE id = $1 RETURNING gift_ideas",
    [row.id, JSON.stringify(output.ideas)],
  );
  return saved.gift_ideas;
}
