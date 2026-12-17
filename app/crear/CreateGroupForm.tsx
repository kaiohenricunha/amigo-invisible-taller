"use client";

import { useActionState, useState } from "react";
import { createGroupAction, type CreateState } from "./actions";

function CopyLink({ label, url }: { label: string; url: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="link">
      <p>{label}</p>
      <code>{url}</code>
      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }}
      >
        {copied ? "¡Copiado!" : "Copiar link"}
      </button>
    </div>
  );
}

export default function CreateGroupForm() {
  const [state, action, pending] = useActionState<CreateState, FormData>(createGroupAction, null);

  if (state && "inviteToken" in state) {
    const origin = window.location.origin;
    return (
      <section className="card">
        <h2>🎉 ¡Grupo creado!</h2>
        <CopyLink label="Link de invitación: compartilo en Slack" url={`${origin}/unirse/${state.inviteToken}`} />
        <CopyLink
          label="Tu link de organizador: guardalo y no lo compartas"
          url={`${origin}/organizar/${state.adminToken}`}
        />
      </section>
    );
  }

  return (
    <form action={action}>
      <section className="card">
        <h2>🎄 El grupo</h2>
        <label>
          Nombre del grupo
          <input name="name" required />
        </label>
        <label>
          Fecha del intercambio
          <input name="exchangeDate" type="date" required />
        </label>
      </section>
      <section className="card">
        <h2>💸 Presupuesto</h2>
        <div className="row">
          <label>
            Monto
            <input name="budgetAmount" type="number" min="1" step="any" inputMode="decimal" required />
          </label>
          <label>
            Moneda
            <select name="currency" defaultValue="ARS">
              <option>ARS</option>
              <option>USD</option>
              <option>BRL</option>
            </select>
          </label>
        </div>
      </section>
      <section className="card">
        <h2>🎅 Vos</h2>
        <label>
          Tu nombre (organizador)
          <input name="organizerName" required autoComplete="given-name" />
        </label>
      </section>
      {state && "error" in state && <p className="error">{state.error}</p>}
      <button type="submit" disabled={pending}>
        {pending ? "Creando..." : "Crear grupo"}
      </button>
    </form>
  );
}
