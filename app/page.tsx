import Link from "next/link";

export default function Home() {
  return (
    <main className="hero">
      <div className="snow far" aria-hidden />
      <div className="snow" aria-hidden />
      <div className="gifts" aria-hidden>
        <span>🎁</span>
        <span>🎄</span>
        <span>🎀</span>
        <span>✨</span>
        <span>⭐</span>
      </div>
      <h1>Amigo invisible</h1>
      <p className="tagline">Armá el amigo invisible de tu equipo en 1 minuto. Sin registro, sin vueltas, con mucha onda.</p>
      <Link className="button" href="/crear">
        Crear grupo
      </Link>
      <Link className="button secondary" href="/demo">
        Ver demo
      </Link>
    </main>
  );
}
