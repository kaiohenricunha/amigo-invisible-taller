import { describe, expect, it } from "vitest";
import { dictionaries, fill, pickLocale } from "@/lib/i18n";

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe("dictionaries", () => {
  const { es, en } = dictionaries;

  it("have the same keys in Spanish and English", () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(es).sort());
  });

  it.each(Object.entries(dictionaries))("has no empty values in %s", (_, dict) => {
    for (const [key, value] of Object.entries(dict)) expect(value.trim(), key).not.toBe("");
  });

  it("use the same placeholders in both languages", () => {
    for (const key of Object.keys(es) as (keyof typeof es)[]) {
      expect(placeholders(en[key]), key).toEqual(placeholders(es[key]));
    }
  });

  it("fill placeholders", () => {
    expect(fill(es.errTooFew, { n: 3 })).toBe("Hacen falta al menos 3 personas para sortear.");
  });
});

describe("pickLocale", () => {
  it.each([
    ["en", "es-AR,es;q=0.9", "en"],
    ["es", "en-US,en;q=0.9", "es"],
    [undefined, null, "es"],
    [undefined, "es-AR,es;q=0.9,en;q=0.8", "es"],
    [undefined, "en-US,en;q=0.9,es;q=0.8", "en"],
    [undefined, "pt-BR,en;q=0.8", "en"],
    [undefined, "es;q=0.5,en-GB;q=0.7", "en"],
    [undefined, "fr-FR", "es"],
  ])("cookie %s, Accept-Language %s -> %s", (cookie, accept, expected) => {
    expect(pickLocale(cookie, accept)).toBe(expected);
  });
});
