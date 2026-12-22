import type { Language } from "@/lib/rediscover-languages";
import { en } from "./en";
import { zhHans } from "./zh-Hans";
import { zhHant } from "./zh-Hant";
import { ja } from "./ja";
import { ko } from "./ko";
import { fr } from "./fr";
import { de } from "./de";
import { es } from "./es";

export type SundancerCopy = typeof en;

export const copy = {
  en,
  "zh-Hans": zhHans,
  "zh-Hant": zhHant,
  ja,
  ko,
  fr,
  de,
  es,
} satisfies Record<Language, SundancerCopy>;
