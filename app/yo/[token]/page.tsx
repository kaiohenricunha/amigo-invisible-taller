import { notFound } from "next/navigation";
import { fill, intlLocale } from "@/lib/i18n";
import { getDict, getLocale } from "@/lib/i18n/server";
import { getParticipant } from "@/lib/participants";
import Reveal from "./Reveal";
import SaveToken from "./SaveToken";

export default async function YoPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const me = await getParticipant(token);
  if (!me) notFound();

  const t = await getDict();
  const intl = intlLocale[await getLocale()];
  const budget = new Intl.NumberFormat(intl, { style: "currency", currency: me.currency }).format(
    Number(me.budget_amount),
  );
  const date = new Intl.DateTimeFormat(intl, { dateStyle: "full", timeZone: "UTC" }).format(
    new Date(`${me.exchange_date}T00:00:00Z`),
  );

  return (
    <main>
      <SaveToken inviteToken={me.invite_token} token={token} />
      <h1>{fill(t.meHello, { name: me.name })}</h1>
      <p>{fill(t.meGroup, { group: me.group_name })}</p>
      <p className="muted">{fill(t.meDate, { date })}</p>
      {me.receiver_name ? (
        <Reveal
          token={token}
          receiver={me.receiver_name}
          wishlist={me.receiver_wishlist!.split("\n")}
          budget={budget}
          ideas={me.gift_ideas}
        />
      ) : (
        <p className="card">{t.meWaiting}</p>
      )}
    </main>
  );
}
