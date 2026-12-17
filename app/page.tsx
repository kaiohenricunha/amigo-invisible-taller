import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Amigo invisible</h1>
      <p>Organizá el amigo invisible de tu equipo en 1 minuto. Sin registro.</p>
      <Link className="button" href="/crear">
        Crear grupo
      </Link>
      <Link className="button secondary" href="/demo">
        Ver demo
      </Link>
    </main>
  );
}
