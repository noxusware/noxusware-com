"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { useMusic } from "@/hooks/useMusic";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const label: Record<Lang, string> = {
  en: "Music",
  hi: "संगीत",
  mr: "संगीत",
  gu: "સંગીત",
  zh: "音乐",
  ja: "音楽",
  ar: "الموسيقى",
  es: "Música",
  fr: "Musique",
};

/** Turns the background music on and off. */
export default function MusicButton({ className }: { className?: string }) {
  const { lang } = useLanguage();
  const { on, toggle } = useMusic();
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={label[lang]}
      title={label[lang]}
      onClick={toggle}
      className={cn("nav-round", on && "text-accent", className)}
    >
      <span aria-hidden="true" className={cn("music-bars", on && "is-on")}>
        <i />
        <i />
        <i />
        <i />
      </span>
    </button>
  );
}
