import { en } from "./en";
import { es, type Dict } from "./es";

export type Locale = "es" | "en";
export type MessageKey = keyof Dict;

export const LOCALE_COOKIE = "lang";
export const dictionaries: Record<Locale, Dict> = { es, en };
export const intlLocale: Record<Locale, string> = { es: "es-AR", en: "en-US" };

// Fills {placeholders} in a dictionary string.
export function fill(text: string, vars: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}

// Cookie first; with no cookie, English only when the browser prefers it over Spanish.
export function pickLocale(cookie: string | undefined, acceptLanguage: string | null): Locale {
  if (cookie === "es" || cookie === "en") return cookie;
  const langs = (acceptLanguage ?? "")
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().toLowerCase().split(";q=");
      return { tag, q: q === undefined ? 1 : Number(q) };
    })
    .sort((a, b) => b.q - a.q);
  const first = langs.find((l) => l.tag.startsWith("en") || l.tag.startsWith("es"));
  return first?.tag.startsWith("en") ? "en" : "es";
}
