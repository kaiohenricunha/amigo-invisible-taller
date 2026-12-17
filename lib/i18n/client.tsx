"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext } from "react";
import { dictionaries, LOCALE_COOKIE, type Locale } from ".";

const LocaleContext = createContext<Locale>("es");

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useDict() {
  return dictionaries[useContext(LocaleContext)];
}

// ES / EN switch: remembers the choice in a cookie for a year and re-renders the page in that language.
export function LanguageSwitch() {
  const locale = useContext(LocaleContext);
  const router = useRouter();
  const choose = (l: Locale) => {
    document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  };
  return (
    <nav className="lang" aria-label={dictionaries[locale].switchLabel}>
      {(["es", "en"] as const).map((l) => (
        <button key={l} type="button" aria-pressed={l === locale} onClick={() => choose(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </nav>
  );
}
