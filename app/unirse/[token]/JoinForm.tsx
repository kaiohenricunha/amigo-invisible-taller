"use client";

import { useActionState } from "react";
import { fill } from "@/lib/i18n";
import { useDict } from "@/lib/i18n/client";
import { joinAction, type JoinState } from "./actions";

export default function JoinForm({ inviteToken }: { inviteToken: string }) {
  const t = useDict();
  const [state, action, pending] = useActionState<JoinState, FormData>(joinAction, null);

  return (
    <form action={action}>
      <input type="hidden" name="inviteToken" value={inviteToken} />
      <section className="card">
        <h2>{t.joinYouHeading}</h2>
        <label>
          {t.joinName}
          <input name="name" required autoComplete="given-name" />
        </label>
      </section>
      <section className="card">
        <h2 id="wishlist">{t.joinWishlist}</h2>
        <fieldset aria-labelledby="wishlist">
          <p className="muted">{t.joinWishlistHint}</p>
          <input name="wish" placeholder={t.joinWish1} required aria-label={fill(t.joinWishLabel, { n: 1 })} />
          <input name="wish" placeholder={t.joinWish2} aria-label={fill(t.joinWishLabel, { n: 2 })} />
          <input name="wish" placeholder={t.joinWish3} aria-label={fill(t.joinWishLabel, { n: 3 })} />
        </fieldset>
      </section>
      <section className="card">
        <h2>{t.joinDislikesHeading}</h2>
        <label>
          {t.joinDislikes}
          <input name="dislikes" placeholder={t.joinDislikesPlaceholder} />
        </label>
      </section>
      {state && <p className="error">{state.error}</p>}
      <button type="submit" disabled={pending}>
        {pending ? t.joinPending : t.joinSubmit}
      </button>
    </form>
  );
}
