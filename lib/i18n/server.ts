import { cookies, headers } from "next/headers";
import { dictionaries, LOCALE_COOKIE, pickLocale, type Locale } from ".";

export async function getLocale(): Promise<Locale> {
  return pickLocale((await cookies()).get(LOCALE_COOKIE)?.value, (await headers()).get("accept-language"));
}

export async function getDict() {
  return dictionaries[await getLocale()];
}
