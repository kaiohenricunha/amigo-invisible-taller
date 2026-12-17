import { notFound } from "next/navigation";
import { getParticipant } from "@/lib/participants";
import Reveal from "./Reveal";
import SaveToken from "./SaveToken";

export default async function YoPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const me = await getParticipant(token);
  if (!me) notFound();

  const budget = new Intl.NumberFormat("es-AR", { style: "currency", currency: me.currency }).format(
    Number(me.budget_amount),
  );

  return (
    <main>
      <SaveToken inviteToken={me.invite_token} token={token} />
      <h1>¡Hola, {me.name}!</h1>
      <p>Estás en {me.group_name}.</p>
      {me.receiver_name ? (
        <Reveal
          token={token}
          receiver={me.receiver_name}
          wishlist={me.receiver_wishlist!.split("\n")}
          budget={budget}
          ideas={me.gift_ideas}
        />
      ) : (
        <p className="card">
          Cuando el organizador haga el sorteo, acá vas a ver a quién le regalás. Guardá este link (también queda
          guardado en este navegador).
        </p>
      )}
    </main>
  );
}
