"use client";

import { createContext } from "react";
import { ui, languages, type Lang } from "@/lib/i18n";
import { getContent } from "@/lib/content-i18n";

type ContextValue = {
  lang: Lang;
  t: (key: keyof (typeof ui)["en"]) => string;
  content: ReturnType<typeof getContent>;
  dir: "ltr" | "rtl";
  /** True on the "page not found" page, which has no versions in other languages. */
  missing: boolean;
};

export const LanguageContext = createContext<ContextValue | null>(null);

/** The language comes from the page's address, so visitors and search engines see the same page. */
export default function LanguageProvider({
  lang,
  missing = false,
  children,
}: {
  lang: Lang;
  missing?: boolean;
  children: React.ReactNode;
}) {
  const dir = languages.find((l) => l.code === lang)?.dir ?? "ltr";
  return (
    <LanguageContext.Provider value={{ lang, t: (key) => ui[lang][key], content: getContent(lang), dir, missing }}>
      {children}
    </LanguageContext.Provider>
  );
}
