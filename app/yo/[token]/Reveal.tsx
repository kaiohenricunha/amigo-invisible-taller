"use client";

import { useState } from "react";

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

export default function Reveal({ receiver, wishlist, budget }: { receiver: string; wishlist: string[]; budget: string }) {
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
    </section>
  );
}
