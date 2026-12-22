import { language, rediscoverLanguages, type Language } from "./rediscover-languages";

export const repository = "https://github.com/aeilot/sundancer";
export const docs = `${repository}/blob/main/docs`;

export function sundancerLanguage(value?: string | null) {
  if (value === "zh-TW") return "zh-Hant";
  if (value === "zh-CN") return "zh-Hans";
  return language(value ?? undefined);
}

export const sundancerRoutes = Object.fromEntries(
  rediscoverLanguages.map(({ code }) => [
    code,
    code === "en" ? "/sundancer" : `/sundancer?lang=${code}`,
  ]),
) as Record<Language, string>;
