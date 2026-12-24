"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { useSound } from "@/hooks/useSound";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const label: Record<Lang, string> = {
  en: "Sound",
  hi: "ध्वनि",
  mr: "आवाज",
  gu: "અવાજ",
  zh: "声音",
  ja: "サウンド",
  ar: "الصوت",
  es: "Sonido",
  fr: "Son",
};

/** Turns the background music and the button taps on and off. */
export default function SoundButton({ className }: { className?: string }) {
  const { lang } = useLanguage();
  const { on, toggle } = useSound();
  return (
    <button
      type="button"
      data-sound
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
