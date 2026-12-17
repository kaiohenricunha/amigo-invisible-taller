import { notFound } from "next/navigation";
import { getInvite } from "@/lib/participants";
import JoinForm from "./JoinForm";
import MyLink from "./MyLink";

export default async function UnirsePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const group = await getInvite(token);
  if (!group) notFound();

  return (
    <main>
      <h1>{group.name}</h1>
      <MyLink inviteToken={token} />
      {group.drawn_at ? (
        <p>El sorteo ya se hizo: ya no te podés sumar a este grupo.</p>
      ) : (
        <>
          <p>Sumate al amigo invisible.</p>
          <JoinForm inviteToken={token} />
        </>
      )}
    </main>
  );
}
