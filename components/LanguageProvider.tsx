"use client";

import { createContext, useEffect, useState } from "react";
import { ui, languages, type Lang } from "@/lib/i18n";
import { getContent } from "@/lib/content-i18n";

type ContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: keyof (typeof ui)["en"]) => string;
  content: ReturnType<typeof getContent>;
  dir: "ltr" | "rtl";
};

export const LanguageContext = createContext<ContextValue | null>(null);

export default function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === "undefined") return "en";
    const saved = localStorage.getItem("noxusware_lang") as Lang | null;
    return saved && languages.some((l) => l.code === saved) ? saved : "en";
  });

  const setLang = (next: Lang) => {
    setLangState(next);
    localStorage.setItem("noxusware_lang", next);
  };

  const dir = languages.find((l) => l.code === lang)?.dir ?? "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t: (key) => ui[lang][key],
        content: getContent(lang),
        dir,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
