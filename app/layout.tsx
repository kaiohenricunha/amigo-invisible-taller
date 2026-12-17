import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { LanguageSwitch, LocaleProvider } from "@/lib/i18n/client";
import { getDict, getLocale } from "@/lib/i18n/server";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: "800", variable: "--font-display" });

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDict();
  return { title: t.metaTitle, description: t.metaDescription };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={display.variable}>
      <body>
        <LocaleProvider locale={locale}>
          <LanguageSwitch />
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
