import { redirect } from "next/navigation";
import { connection } from "next/server";
import { query } from "@/lib/db";

// Must match DEMO_INVITE in scripts/seed-demo.mjs.
const DEMO_INVITE = "demo-taller";

// Drops the visitor into the personal page of a random person of the seeded demo group.
export default async function DemoPage() {
  await connection();
  const [p] = await query<{ token: string }>(
    `SELECT p.token FROM participants p JOIN groups g ON g.id = p.group_id
     WHERE g.invite_token = $1 ORDER BY random() LIMIT 1`,
    [DEMO_INVITE],
  );
  if (!p) {
    return (
      <main>
        <h1>Demo</h1>
        <p>La demo todavía no está cargada. Corré npm run db:seed-demo.</p>
      </main>
    );
  }
  redirect(`/yo/${p.token}`);
}
