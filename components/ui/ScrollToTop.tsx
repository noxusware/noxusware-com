"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import type { Lang } from "@/lib/i18n";

const label: Record<Lang, string> = {
  en: "Back to top",
  hi: "ऊपर जाएँ",
  mr: "वर जा",
  gu: "ઉપર જાઓ",
  zh: "返回顶部",
  ja: "ページの先頭へ",
  ar: "العودة إلى الأعلى",
  es: "Volver arriba",
  fr: "Retour en haut",
};

export default function ScrollToTop() {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const v = window.scrollY > 600;
        setVisible((prev) => (prev === v ? prev : v));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label={label[lang]}
      onClick={() => {
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: still ? "instant" : "smooth" });
      }}
      className={`fixed bottom-[5.25rem] right-6 z-50 grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-accent shadow-lg transition-all duration-300 hover:bg-accent hover:text-canvas ${
        visible ? "translate-y-0 opacity-100" : "invisible translate-y-4 opacity-0"
      }`}
    >
      ↑
    </button>
  );
}
