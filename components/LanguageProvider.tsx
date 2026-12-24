"use client";

import { createContext } from "react";
import TextProvider from "@/components/TextProvider";
import { languages, type Lang, type Ui } from "@/lib/i18n";
import type { Texts } from "@/lib/texts";

type ContextValue = {
  lang: Lang;
  t: (key: keyof Ui) => string;
  content: Texts["content"];
  dir: "ltr" | "rtl";
  /** True on the "page not found" page, which has no versions in other languages. */
  missing: boolean;
};

export const LanguageContext = createContext<ContextValue | null>(null);

/** The language comes from the page's address, so visitors and search engines see the same page. */
export default function LanguageProvider({
  lang,
  texts,
  missing = false,
  children,
}: {
  lang: Lang;
  /** The text of the menu, the footer and everything else that is on every page. */
  texts: Partial<Texts> & Pick<Texts, "content" | "ui">;
  missing?: boolean;
  children: React.ReactNode;
}) {
  const dir = languages.find((l) => l.code === lang)?.dir ?? "ltr";
  return (
    <LanguageContext.Provider value={{ lang, t: (key) => texts.ui[key], content: texts.content, dir, missing }}>
      <TextProvider texts={texts}>{children}</TextProvider>
    </LanguageContext.Provider>
  );
}
