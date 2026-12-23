import { language, rediscoverLanguages, type Language } from "./rediscover-languages";

export const agentboxRoutes = Object.fromEntries(
  rediscoverLanguages.map(({ code }) => [
    code, code === "en" ? "/agentbox" : `/agentbox?lang=${code}`,
  ]),
) as Record<Language, string>;

export function agentboxLanguage(value?: string | null) {
  if (value === "zh-CN") return "zh-Hans";
  if (value === "zh-TW") return "zh-Hant";
  return language(value ?? undefined);
}
