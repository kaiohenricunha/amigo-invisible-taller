import { notFound } from "next/navigation";
import { getDict } from "@/lib/i18n/server";
import { getInvite } from "@/lib/participants";
import JoinForm from "./JoinForm";
import MyLink from "./MyLink";

export default async function UnirsePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const group = await getInvite(token);
  if (!group) notFound();
  const t = await getDict();

  return (
    <main>
      <div>
        <h1>{group.name}</h1>
        <p className="muted">{t.joinIntro}</p>
      </div>
      <MyLink inviteToken={token} />
      {group.drawn_at ? (
        <section className="card">
          <h2>{t.joinClosedHeading}</h2>
          <p>{t.joinClosed}</p>
        </section>
      ) : (
        <JoinForm inviteToken={token} />
      )}
    </main>
  );
}
