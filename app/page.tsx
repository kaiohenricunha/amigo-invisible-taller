import Link from "next/link";
import { getDict } from "@/lib/i18n/server";

export default async function Home() {
  const t = await getDict();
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
      <h1>{t.homeTitle}</h1>
      <p className="tagline">{t.homeTagline}</p>
      <Link className="button" href="/crear">
        {t.homeCreate}
      </Link>
      <Link className="button secondary" href="/demo">
        {t.homeDemo}
      </Link>
    </main>
  );
}
