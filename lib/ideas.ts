import { generateText, Output } from "ai";
import { z } from "zod";
import { query } from "./db";

export type GiftIdea = { idea: string; line: string };

const schema = z.object({
  ideas: z.array(z.object({ idea: z.string(), line: z.string() })).length(5),
});

// Ideas are generated once per giver (through Vercel AI Gateway) and cached in participants.gift_ideas.
// Returns undefined when the token does not exist or the draw has not happened yet.
export async function getGiftIdeas(token: string): Promise<GiftIdea[] | undefined> {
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

  const { output } = await generateText({
    model: "anthropic/claude-haiku-5.5",
    output: Output.object({ schema }),
    prompt: `Sos un amigo argentino con mucha onda ayudando en un amigo invisible de trabajo.
Proponé exactamente 5 ideas de regalo concretas que cuesten como máximo ${Number(row.budget_amount)} ${row.currency}.
Basate en su lista de deseos y evitá todo lo que no le gusta.
Para cada idea, escribí una frase corta y graciosa en español rioplatense (voseo).

Lista de deseos:
${row.wishlist}

No le gusta:
${row.dislikes || "(nada en particular)"}`,
  });

  // COALESCE keeps the first ideas stored if two requests race.
  const [saved] = await query<{ gift_ideas: GiftIdea[] }>(
    "UPDATE participants SET gift_ideas = COALESCE(gift_ideas, $2::text::jsonb) WHERE id = $1 RETURNING gift_ideas",
    [row.id, JSON.stringify(output.ideas)],
  );
  return saved.gift_ideas;
}
