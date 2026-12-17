"use client";

import { useActionState } from "react";
import { joinAction, type JoinState } from "./actions";

export default function JoinForm({ inviteToken }: { inviteToken: string }) {
  const [state, action, pending] = useActionState<JoinState, FormData>(joinAction, null);

  return (
    <form action={action}>
      <input type="hidden" name="inviteToken" value={inviteToken} />
      <label>
        Tu nombre
        <input name="name" required autoComplete="given-name" />
      </label>
      <fieldset>
        <legend>Tu lista de deseos (hasta 3)</legend>
        <input name="wish" placeholder="Un libro de cocina" required aria-label="Deseo 1" />
        <input name="wish" placeholder="Algo para el mate" aria-label="Deseo 2" />
        <input name="wish" placeholder="Una planta" aria-label="Deseo 3" />
      </fieldset>
      <label>
        Cosas que no me gustan
        <input name="dislikes" placeholder="Tazas, perfumes..." />
      </label>
      {state && <p className="error">{state.error}</p>}
      <button type="submit" disabled={pending}>
        {pending ? "Sumándote..." : "Sumarme"}
      </button>
    </form>
  );
}
