import { languages, type Lang } from "@/lib/i18n";

/**
 * Languages search engines are asked to show. The others have pages too, but marked "noindex" until
 * Google has settled on these. To release one, add it here: the sitemap and the links between versions follow.
 */
export const LISTED: Lang[] = ["en", "hi", "mr"];

/** Every language except English, which keeps the addresses without a code in front. */
export const otherLangs = languages.map((l) => l.code).filter((code) => code !== "en");

const isLang = (code: string | undefined): code is Lang => languages.some((l) => l.code === code);

/** "/about/" in Hindi is "/hi/about/". Other sites, "#place" and mail links stay as they are. */
export const localePath = (href: string, lang: Lang) =>
  lang === "en" || !href.startsWith("/") ? href : `/${lang}${href}`;

/** Splits an address into its language and the English address of the same page. */
export function splitPath(pathname: string): { lang: Lang; path: string } {
  const [, first, ...rest] = pathname.split("/");
  return isLang(first) && first !== "en" ? { lang: first, path: `/${rest.join("/")}` } : { lang: "en", path: pathname };
}

export const toLang = (code: string | undefined): Lang => (isLang(code) ? code : "en");
