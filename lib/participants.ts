import { query } from "./db";
import { derangement } from "./draw";
import { newToken } from "./groups";
import type { GiftIdea } from "./ideas";

export const MIN_PARTICIPANTS = 3;

export type NewParticipant = { name: string; wishlist: string[]; dislikes: string };

export async function getInvite(inviteToken: string) {
  const [group] = await query<{ name: string; drawn_at: string | null }>(
    "SELECT name, drawn_at FROM groups WHERE invite_token = $1",
    [inviteToken],
  );
  return group;
}

export async function joinGroup(
  inviteToken: string,
  p: NewParticipant,
): Promise<{ error: string } | { token: string }> {
  const name = p.name.trim();
  const wishlist = p.wishlist.map((w) => w.trim()).filter(Boolean).slice(0, 3);
  if (!name) return { error: "Poné tu nombre." };
  if (!wishlist.length) return { error: "Escribí al menos un deseo." };

  const [group] = await query<{ id: string; drawn_at: string | null }>(
    "SELECT id, drawn_at FROM groups WHERE invite_token = $1",
    [inviteToken],
  );
  if (!group) return { error: "Este link de invitación no existe." };
  if (group.drawn_at) return { error: "El sorteo ya se hizo: ya no te podés sumar." };

  const token = newToken();
  const rows = await query(
    `INSERT INTO participants (group_id, name, wishlist, dislikes, token)
     SELECT id, $2, $3, $4, $5 FROM groups
     WHERE id = $1 AND drawn_at IS NULL
       AND NOT EXISTS (SELECT 1 FROM participants WHERE group_id = $1 AND lower(name) = lower($2))
     RETURNING token`,
    [group.id, name, wishlist.join("\n"), p.dislikes.trim(), token],
  );
  if (!rows.length) return { error: `Ya hay alguien llamado "${name}" en el grupo. Probá con tu apellido.` };
  return { token };
}

export async function getParticipant(token: string) {
  const [row] = await query<{
    name: string;
    group_name: string;
    budget_amount: string;
    currency: string;
    invite_token: string;
    drawn_at: string | null;
    receiver_name: string | null;
    receiver_wishlist: string | null;
    gift_ideas: GiftIdea[] | null;
  }>(
    `SELECT p.name, p.gift_ideas, g.name AS group_name, g.budget_amount, g.currency, g.invite_token, g.drawn_at,
            r.name AS receiver_name, r.wishlist AS receiver_wishlist
     FROM participants p
     JOIN groups g ON g.id = p.group_id
     LEFT JOIN matches m ON m.giver_id = p.id
     LEFT JOIN participants r ON r.id = m.receiver_id
     WHERE p.token = $1`,
    [token],
  );
  return row;
}

export async function getOrganizerView(adminToken: string) {
  const [group] = await query<{ id: string; name: string; organizer_name: string; drawn_at: string | null }>(
    "SELECT id, name, organizer_name, drawn_at FROM groups WHERE admin_token = $1",
    [adminToken],
  );
  if (!group) return undefined;
  const people = await query<{ name: string }>("SELECT name FROM participants WHERE group_id = $1 ORDER BY name", [
    group.id,
  ]);
  return { name: group.name, organizerName: group.organizer_name, drawn: !!group.drawn_at, names: people.map((p) => p.name) };
}

// The draw is stored once: drawn_at and all matches are written in a single statement,
// and only if the group is not drawn yet and nobody joined since we read the participants.
export async function runDraw(adminToken: string): Promise<{ error: string } | null> {
  const [group] = await query<{ id: string; drawn_at: string | null }>(
    "SELECT id, drawn_at FROM groups WHERE admin_token = $1",
    [adminToken],
  );
  if (!group) return { error: "Este link de organizador no existe." };
  if (group.drawn_at) return { error: "El sorteo ya se hizo." };

  const ids = (await query<{ id: string }>("SELECT id FROM participants WHERE group_id = $1", [group.id])).map(
    (r) => r.id,
  );
  if (ids.length < MIN_PARTICIPANTS) return { error: `Hacen falta al menos ${MIN_PARTICIPANTS} personas para sortear.` };

  const receivers = derangement(ids.length).map((i) => ids[i]);
  const rows = await query(
    `WITH g AS (
       UPDATE groups SET drawn_at = now()
       WHERE id = $1 AND drawn_at IS NULL
         AND (SELECT count(*) FROM participants WHERE group_id = $1) = $4
       RETURNING id
     )
     INSERT INTO matches (group_id, giver_id, receiver_id)
     SELECT g.id, m.giver, m.receiver FROM g, unnest($2::uuid[], $3::uuid[]) AS m(giver, receiver)
     RETURNING giver_id`,
    [group.id, ids, receivers, ids.length],
  );
  if (!rows.length) return { error: "Algo cambió mientras sorteabas. Recargá la página y probá de nuevo." };
  return null;
}
