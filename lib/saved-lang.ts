import { languages, type Lang } from "@/lib/i18n";

/** Before a language link opens, adds the "?topic=" and "#place" of the current address to it. */
export function keepPlace(link: HTMLAnchorElement) {
  link.search = window.location.search;
  link.hash = window.location.hash;
}

const KEY = "noxusware_lang";

/** The language this visitor chose last, if any. */
export function readSavedLang(): Lang | null {
  try {
    return languages.find((l) => l.code === localStorage.getItem(KEY))?.code ?? null;
  } catch {
    return null;
  }
}

export function saveLang(lang: Lang) {
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // Storage is blocked. The address still carries the language.
  }
}
