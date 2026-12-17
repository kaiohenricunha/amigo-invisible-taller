import { notFound } from "next/navigation";
import { fill } from "@/lib/i18n";
import { getDict } from "@/lib/i18n/server";
import { getOrganizerView, MIN_PARTICIPANTS } from "@/lib/participants";
import DrawButton from "./DrawButton";

export default async function OrganizarPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const group = await getOrganizerView(token);
  if (!group) notFound();
  const t = await getDict();

  return (
    <main>
      <div>
        <h1>{group.name}</h1>
        <p className="muted">{fill(t.orgBy, { name: group.organizerName })}</p>
      </div>
      <section className="card">
        <h2>{fill(t.orgJoined, { n: group.names.length })}</h2>
        <ul className="names">
          {group.names.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </section>
      <section className="card">
        <h2>{t.orgDrawHeading}</h2>
        {group.drawn ? (
          <p>{t.orgDrawn}</p>
        ) : (
          <>
            <p>
              {group.names.length < MIN_PARTICIPANTS
                ? fill(t.errTooFew, { n: MIN_PARTICIPANTS })
                : t.orgReady}
            </p>
            <DrawButton adminToken={token} enabled={group.names.length >= MIN_PARTICIPANTS} />
          </>
        )}
      </section>
    </main>
  );
}
