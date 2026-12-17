"use client";

import { useState, useTransition } from "react";
import { useDict } from "@/lib/i18n/client";
import type { GiftIdea } from "@/lib/ideas";
import { ideasAction } from "./actions";

const COLORS = ["#c8102e", "#f2c14e", "#f6ecd9", "#2e8b57"];
// Stored ideas have no emoji, so the cards pick one by position.
const EMOJIS = ["🎁", "✨", "🎄", "🧉", "⭐"];

// Pieces burst out from the centre of the screen (hidden under prefers-reduced-motion).
function Confetti() {
  const [pieces] = useState(() =>
    Array.from({ length: 80 }, (_, i) => {
      const angle = Math.random() * 2 * Math.PI;
      const dist = 120 + Math.random() * 260;
      return {
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist + 120,
        r: Math.random() * 1080 - 540,
        delay: Math.random() * 0.15,
        color: COLORS[i % COLORS.length],
      };
    }),
  );
  return (
    <div className="confetti" aria-hidden>
      {pieces.map((p, i) => (
        <span
          key={i}
          style={
            {
              background: p.color,
              animationDelay: `${p.delay}s`,
              "--x": `${p.x}px`,
              "--y": `${p.y}px`,
              "--r": `${p.r}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

function Ideas({ token, cached }: { token: string; cached: GiftIdea[] | null }) {
  const t = useDict();
  const [ideas, setIdeas] = useState(cached);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  if (ideas) {
    return (
      <>
        <h3>{t.ideasHeading}</h3>
        <ol className="ideas">
          {ideas.map((it, i) => (
            <li key={i}>
              <span className="emoji" aria-hidden>
                {EMOJIS[i % EMOJIS.length]}
              </span>
              <strong>{it.idea}</strong>
              <em>{it.line}</em>
            </li>
          ))}
        </ol>
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            const res = await ideasAction(token);
            if ("ideas" in res) setIdeas(res.ideas);
            else setError(res.error);
          })
        }
      >
        {pending ? t.ideasPending : t.ideasButton}
      </button>
      {error && <p className="error">{error}</p>}
    </>
  );
}

export default function Reveal({
  token,
  receiver,
  wishlist,
  budget,
  ideas,
}: {
  token: string;
  receiver: string;
  wishlist: string[];
  budget: string;
  ideas: GiftIdea[] | null;
}) {
  const t = useDict();
  const [open, setOpen] = useState(false);
  const [opening, setOpening] = useState(false);

  if (!open) {
    return (
      <button
        type="button"
        className={opening ? "gift opening" : "gift"}
        disabled={opening}
        onClick={() => {
          // With reduced motion the box opens at once; otherwise the opening animation plays first.
          if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setOpen(true);
          setOpening(true);
          setTimeout(() => setOpen(true), 550);
        }}
      >
        <span className="gift-icon">🎁</span>
        {t.revealTap}
      </button>
    );
  }

  return (
    <section className="reveal">
      <Confetti />
      <p>{t.revealYouGot}</p>
      <h2 className="receiver">{receiver}</h2>
      <h3>{t.revealWishlist}</h3>
      <ul>
        {wishlist.map((w, i) => (
          <li key={i}>{w}</li>
        ))}
      </ul>
      <p>
        {t.revealBudget} <strong>{budget}</strong>
      </p>
      <Ideas token={token} cached={ideas} />
    </section>
  );
}
