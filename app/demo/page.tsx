import { redirect } from "next/navigation";
import { connection } from "next/server";
import { query } from "@/lib/db";
import { getDict, getLocale } from "@/lib/i18n/server";

// Must match DEMO_INVITES in scripts/seed-demo.mjs: one demo group per language.
const DEMO_INVITES = { es: "demo-taller", en: "demo-taller-en" };

// Drops the visitor into the personal page of a random person of the seeded demo group in their language.
export default async function DemoPage() {
  await connection();
  const [p] = await query<{ token: string }>(
    `SELECT p.token FROM participants p JOIN groups g ON g.id = p.group_id
     WHERE g.invite_token = $1 ORDER BY random() LIMIT 1`,
    [DEMO_INVITES[await getLocale()]],
  );
  if (!p) {
    const t = await getDict();
    return (
      <main>
        <h1>{t.demoTitle}</h1>
        <p>{t.demoMissing}</p>
      </main>
    );
  }
  redirect(`/yo/${p.token}`);
}
