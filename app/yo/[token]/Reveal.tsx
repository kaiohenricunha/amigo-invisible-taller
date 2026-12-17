"use client";

import { useState, useTransition } from "react";
import type { GiftIdea } from "@/lib/ideas";
import { ideasAction } from "./actions";

const COLORS = ["#c8102e", "#f2c14e", "#f6ecd9", "#2e8b57"];

function Confetti() {
  const [pieces] = useState(() =>
    Array.from({ length: 60 }, (_, i) => ({
      left: Math.random() * 100,
      delay: Math.random() * 0.8,
      duration: 2 + Math.random() * 1.5,
      color: COLORS[i % COLORS.length],
    })),
  );
  return (
    <div className="confetti" aria-hidden>
      {pieces.map((p, i) => (
        <span
          key={i}
          style={{
            left: `${p.left}%`,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

function Ideas({ token, cached }: { token: string; cached: GiftIdea[] | null }) {
  const [ideas, setIdeas] = useState(cached);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  if (ideas) {
    return (
      <>
        <h3>Ideas de regalo</h3>
        <ol className="ideas">
          {ideas.map((it, i) => (
            <li key={i}>
              <strong>{it.idea}</strong>
              <span>{it.line}</span>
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
        {pending ? "Pensando ideas…" : "✨ Ideas de regalo con IA"}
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
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <button type="button" className="gift" onClick={() => setOpen(true)}>
        <span className="gift-icon">🎁</span>
        Tocá para descubrir a quién le regalás
      </button>
    );
  }

  return (
    <section className="reveal">
      <Confetti />
      <p>Te tocó:</p>
      <h2 className="receiver">{receiver}</h2>
      <h3>Su lista de deseos</h3>
      <ul>
        {wishlist.map((w, i) => (
          <li key={i}>{w}</li>
        ))}
      </ul>
      <p>
        Presupuesto: <strong>{budget}</strong>
      </p>
      <Ideas token={token} cached={ideas} />
    </section>
  );
}
