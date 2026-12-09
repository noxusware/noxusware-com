"use client";

import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { content } from "@/lib/content";

const chartBars = [42, 58, 36, 72, 54, 88, 66, 46, 78, 60];

export default function Hero() {
  const { hero } = content;
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 120]);
  const reduce = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), {
    stiffness: 140,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), {
    stiffness: 140,
    damping: 18,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line bg-canvas"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-x-0 -top-20 -bottom-20 bg-[radial-gradient(circle_at_75%_20%,rgba(128,128,128,0.16),transparent_40%),radial-gradient(circle_at_20%_80%,rgba(128,128,128,0.12),transparent_40%)]"
      />
      <div className="container-x relative grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div>
          <motion.a
            href="#platform"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-3 py-1.5 text-sm text-muted"
          >
            <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-canvas">
              New
            </span>
            {hero.tag}
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-7 text-5xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-6xl md:text-7xl"
          >
            {hero.headline}{" "}
            <em className="font-serif font-normal italic text-accent">
              {hero.headlineAccent}
            </em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
          >
            {hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#contact"
              className="inline-flex h-13 items-center gap-2 rounded-full bg-accent px-7 text-base font-semibold text-canvas shadow-[0_12px_40px_rgba(0,0,0,0.28)] transition-transform hover:-translate-y-0.5"
            >
              Get Started <span aria-hidden="true">→</span>
            </a>
            <a
              href="#workflow"
              className="inline-flex h-13 items-center gap-2 rounded-full border border-line px-7 text-base font-semibold text-ink transition-colors hover:bg-white/5"
            >
              See how it works <span aria-hidden="true">→</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{ rotateX, rotateY, transformPerspective: 1000 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative will-change-transform"
        >
          <div className="glow overflow-hidden rounded-2xl border border-line bg-[#0d0f13] shadow-2xl">
            <div className="flex h-11 items-center gap-1.5 border-b border-line px-4">
              <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
            </div>
            <div className="grid grid-cols-[7rem_1fr] sm:grid-cols-[8rem_1fr]">
              <aside className="border-r border-line bg-surface/60 p-4">
                <div className="font-mono text-[11px] font-bold tracking-wide text-ink">
                  ◈ {hero.dashboard.brand}
                </div>
                <nav className="mt-5 space-y-1">
                  {hero.dashboard.nav.map((item) => (
                    <div
                      key={item}
                      className={
                        item === hero.dashboard.active
                          ? "rounded-md bg-accent/15 px-2.5 py-1.5 text-[11px] font-semibold text-accent"
                          : "rounded-md px-2.5 py-1.5 text-[11px] text-muted"
                      }
                    >
                      {item}
                    </div>
                  ))}
                </nav>
              </aside>
              <div className="relative overflow-hidden p-5">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-16 animate-scan bg-gradient-to-b from-transparent via-accent/10 to-transparent"
                />
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-bold">{hero.dashboard.title}</h4>
                  <span className="font-mono text-[11px] text-muted">
                    {hero.dashboard.company}
                  </span>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  {hero.dashboard.cards.map((card) => (
                    <div
                      key={card.label}
                      className="rounded-lg border border-line bg-white/[0.02] p-3"
                    >
                      <div className="font-mono text-[9px] uppercase tracking-wider text-muted">
                        {card.label}
                      </div>
                      <div className="mt-1.5 text-xs font-bold">{card.value}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex h-28 items-end gap-1.5">
                  {chartBars.map((h, i) => (
                    <motion.i
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 0.6, delay: 0.5 + i * 0.05 }}
                      className="flex-1 rounded-sm bg-gradient-to-t from-accent/40 to-accent"
                    />
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-[11px]">
                  <span className="text-muted">
                    {hero.dashboard.legend.label}
                  </span>
                  <span className="font-semibold">
                    {hero.dashboard.legend.value}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
