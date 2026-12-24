"use client";

import { useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/hooks/useLanguage";
import { languages, type Lang } from "@/lib/i18n";
import { localePath, splitPath } from "@/lib/locale";
import { keepPlace, readSavedLang, saveLang } from "@/lib/saved-lang";

/** "View this page in ..." and "Close", in the language offered. */
const text: Record<Lang, [view: string, close: string]> = {
  en: ["View in English", "Close"],
  hi: ["हिन्दी में देखें", "बंद करें"],
  mr: ["मराठीत पाहा", "बंद करा"],
  gu: ["ગુજરાતીમાં જુઓ", "બંધ કરો"],
  zh: ["查看中文版", "关闭"],
  ja: ["日本語で見る", "閉じる"],
  ar: ["عرض بالعربية", "إغلاق"],
  es: ["Ver en español", "Cerrar"],
  fr: ["Voir en français", "Fermer"],
};

const never = () => () => {};

/** Offers the language chosen on an earlier visit when this page is in another one. Never switches by itself. */
export default function LanguageHint() {
  const { lang, missing } = useLanguage();
  const { path } = splitPath(usePathname());
  const saved = useSyncExternalStore(never, readSavedLang, () => null);
  const [closed, setClosed] = useState(false);
  if (closed || !saved || saved === lang) return null;

  const [view, close] = text[saved];
  return (
    <div
      lang={saved}
      dir={languages.find((l) => l.code === saved)?.dir}
      className="fixed bottom-5 left-4 z-50 flex sm:left-1/2 sm:-translate-x-1/2 max-w-[calc(100vw-6.5rem)] items-center gap-1 rounded-full border border-line bg-surface ps-5 pe-1.5 text-ink shadow-lg"
    >
      <a
        href={localePath(missing ? "/" : path, saved)}
        onClick={(e) => keepPlace(e.currentTarget)}
        className="inline-flex min-h-12 items-center font-semibold underline-offset-4 hover:underline"
      >
        {view}
      </a>
      <button
        type="button"
        aria-label={close}
        onClick={() => {
          saveLang(lang);
          setClosed(true);
        }}
        className="grid size-11 place-items-center rounded-full text-xl text-muted hover:text-ink"
      >
        ×
      </button>
    </div>
  );
}
