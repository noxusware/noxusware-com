"use client";

import { useEffect, useRef } from "react";

const TICKS = 64;

/** Ruler on the edge of the screen. The marks near the current scroll position grow. */
export default function RulerProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const draw = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const at = max > 0 ? (window.scrollY / max) * (TICKS - 1) : 0;
      const ticks = ref.current?.children ?? [];
      for (let i = 0; i < ticks.length; i++) {
        const near = Math.exp(-((i - at) ** 2) / 14);
        const tick = ticks[i] as HTMLElement;
        tick.style.transform = `scaleX(${0.4 + near * 0.6})`;
        tick.style.opacity = String(0.22 + near * 0.78);
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 end-0 z-40 hidden w-5 flex-col items-end justify-between py-1 lg:flex"
    >
      {Array.from({ length: TICKS }, (_, i) => (
        <span key={i} className="block h-px w-full origin-right bg-ink opacity-20 rtl:origin-left" />
      ))}
    </div>
  );
}
