"use client";

import { useActionState, useState } from "react";
import { useDict } from "@/lib/i18n/client";
import { createGroupAction, type CreateState } from "./actions";

function CopyLink({ label, url }: { label: string; url: string }) {
  const t = useDict();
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
        {copied ? t.copied : t.copy}
      </button>
    </div>
  );
}

export default function CreateGroupForm() {
  const t = useDict();
  const [state, action, pending] = useActionState<CreateState, FormData>(createGroupAction, null);

  if (state && "inviteToken" in state) {
    const origin = window.location.origin;
    return (
      <section className="card">
        <h2>{t.createdHeading}</h2>
        <CopyLink label={t.createdInvite} url={`${origin}/unirse/${state.inviteToken}`} />
        <CopyLink
          label={t.createdAdmin}
          url={`${origin}/organizar/${state.adminToken}`}
        />
      </section>
    );
  }

  return (
    <form action={action}>
      <section className="card">
        <h2>{t.createGroupHeading}</h2>
        <label>
          {t.createName}
          <input name="name" required />
        </label>
        <label>
          {t.createDate}
          <input name="exchangeDate" type="date" required />
        </label>
      </section>
      <section className="card">
        <h2>{t.createBudgetHeading}</h2>
        <div className="row">
          <label>
            {t.createAmount}
            <input name="budgetAmount" type="number" min="1" step="any" inputMode="decimal" required />
          </label>
          <label>
            {t.createCurrency}
            <select name="currency" defaultValue="ARS">
              <option>ARS</option>
              <option>USD</option>
              <option>BRL</option>
            </select>
          </label>
        </div>
      </section>
      <section className="card">
        <h2>{t.createYouHeading}</h2>
        <label>
          {t.createOrganizer}
          <input name="organizerName" required autoComplete="given-name" />
        </label>
      </section>
      {state && "error" in state && <p className="error">{state.error}</p>}
      <button type="submit" disabled={pending}>
        {pending ? t.createPending : t.createSubmit}
      </button>
    </form>
  );
}
