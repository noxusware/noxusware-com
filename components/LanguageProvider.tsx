"use client";

import { createContext, useEffect, useSyncExternalStore } from "react";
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

const LANG_EVENT = "noxusware-lang-change";

const readLang = (): Lang => {
  const saved = localStorage.getItem("noxusware_lang");
  return languages.find((l) => l.code === saved)?.code ?? "en";
};

const subscribe = (callback: () => void) => {
  window.addEventListener("storage", callback);
  window.addEventListener(LANG_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANG_EVENT, callback);
  };
};

export default function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // The server always renders English; the saved language follows right after loading.
  const lang = useSyncExternalStore(subscribe, readLang, () => "en" as Lang);

  const setLang = (next: Lang) => {
    localStorage.setItem("noxusware_lang", next);
    window.dispatchEvent(new Event(LANG_EVENT));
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
