import copyData from "@/data/copy.json";
import type { Lang } from "./site";

// A bilingual string node from copy.json.
export type LangString = { en: string; fr: string };

// copy.json holds all client-facing strings (FR default voice + EN).
export const copy = copyData as typeof copyData;

// Resolve a bilingual node to the active language. Falls back to EN.
export function t(node: LangString | undefined | null, lang: Lang): string {
  if (!node) return "";
  return node[lang] ?? node.en ?? "";
}
