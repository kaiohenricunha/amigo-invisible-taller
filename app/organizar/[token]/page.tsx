import { notFound } from "next/navigation";
import { getOrganizerView, MIN_PARTICIPANTS } from "@/lib/participants";
import DrawButton from "./DrawButton";

export default async function OrganizarPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const group = await getOrganizerView(token);
  if (!group) notFound();

  return (
    <main>
      <div>
        <h1>{group.name}</h1>
        <p className="muted">Organiza: {group.organizerName}</p>
      </div>
      <section className="card">
        <h2>Se sumaron {group.names.length}</h2>
        <ul className="names">
          {group.names.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </section>
      <section className="card">
        <h2>🎲 Sorteo</h2>
        {group.drawn ? (
          <p>¡Sorteo hecho! Cada uno ve a quién le regala en su link personal.</p>
        ) : (
          <>
            <p>
              {group.names.length < MIN_PARTICIPANTS
                ? `Hacen falta al menos ${MIN_PARTICIPANTS} personas para sortear.`
                : "Cuando estén todos, sorteá. El sorteo es uno solo y no se puede rehacer."}
            </p>
            <DrawButton adminToken={token} enabled={group.names.length >= MIN_PARTICIPANTS} />
          </>
        )}
      </section>
    </main>
  );
}
