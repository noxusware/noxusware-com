"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLanguage } from "@/hooks/useLanguage";
import { useStill } from "@/hooks/useStill";
import { track } from "@/lib/analytics";
import { LEEDZA_URL } from "@/lib/leedza";
import { getLeedzaStory } from "@/lib/leedza-story";

/**
 * The end of the black footer. Scrolling on through it fills the line and opens leedza.com in a new
 * tab. Browsers only allow that after a click or key press on the page, so when one refuses, the
 * line becomes a button. Arriving at the end without scrolling (a reload) does nothing.
 */
export default function Handoff() {
  const { lang } = useLanguage();
  const s = getLeedzaStory(lang);
  const still = useStill();
  const ref = useRef<HTMLElement>(null);
  /** The visitor has scrolled by hand. Restoring a position is not that. */
  const moved = useRef(false);
  /** Set on the way in, cleared once opened, so staying near the end opens one tab and not several. */
  const armed = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [refused, setRefused] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });

  useEffect(() => {
    const onInput = () => {
      moved.current = true;
    };
    const inputs = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
    inputs.forEach((name) => window.addEventListener(name, onInput, { passive: true }));
    return () => {
      inputs.forEach((name) => window.removeEventListener(name, onInput));
      clearTimeout(timer.current);
    };
  }, []);

  const open = () => {
    armed.current = false;
    // Without "noopener" in the call, because that hides whether the browser refused.
    const tab = window.open(LEEDZA_URL, "_blank");
    if (tab) tab.opener = null;
    if (tab) track("leedza_open");
    setRefused(!tab);
  };

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (still) return;
    if (v < 0.97) {
      clearTimeout(timer.current);
      if (v < 0.4) {
        armed.current = moved.current && v > 0.02;
        setRefused(false);
      }
      return;
    }
    if (!armed.current) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(open, 250);
  });

  return (
    <section ref={ref} className="relative z-10 h-[70svh] bg-[#0a0b0b] text-[#eceeeb]">
      <a
        href={LEEDZA_URL}
        target="_blank"
        rel="noopener"
        className="flex h-full flex-col items-center justify-end gap-6 px-6 pb-[12svh] text-center"
      >
        <span aria-live="polite">
          {refused || still ? (
            <span className="inline-flex min-h-16 items-center gap-3 rounded-full bg-[#f5f5f7] px-9 text-xl font-semibold text-[#111] md:min-h-20 md:px-12 md:text-2xl">
              {s.open}
              <span aria-hidden="true" className="rtl:-scale-x-100">↗</span>
            </span>
          ) : (
            <span className="display text-[clamp(1.75rem,4vw,3.5rem)]">{s.keep}</span>
          )}
        </span>
        <span aria-hidden="true" className="h-1 w-56 overflow-hidden rounded-full bg-white/15">
          <motion.span style={{ scaleX: scrollYProgress }} className="block h-full origin-left bg-[#5fbf98] rtl:origin-right" />
        </span>
      </a>
    </section>
  );
}
