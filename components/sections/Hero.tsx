"use client";

import { useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export default function Hero() {
  const { t, content } = useLanguage();
  const { hero } = content;
  const automationSteps = [
    { label: t("research"), subs: ["Products", "Audience", "Market"] },
    { label: t("strategy"), subs: ["Position", "Channels", "Plan"] },
    { label: t("budget"), subs: ["Core", "Social", "Testing"] },
    { label: t("launch"), subs: ["Run", "Track", "Optimize"] },
  ];
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 120]);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(
      () => setActive((a) => (a + 1) % 4),
      1600,
    );
    return () => clearInterval(id);
  }, [reduce]);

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
          <div className="glow overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl">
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
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                    {t("live")}
                  </span>
                </div>

                <svg
                  viewBox="0 0 460 235"
                  className="mt-4 w-full"
                  role="img"
                  aria-label="Marketing automation flow"
                >
                  {automationSteps.map((step, i) => {
                    const x = 80 + i * 100;
                    const done = reduce ? true : i < active;
                    const running = !reduce && i === active;
                    const lit = done || running;
                    const subs = step.subs.map((title, si) => ({
                      title,
                      dx: si === 0 ? -34 : si === 1 ? 0 : 34,
                      dy: si === 1 ? -68 : -60,
                    }));

                    return (
                      <g key={step.label}>
                        {i < automationSteps.length - 1 && (
                          <line
                            x1={x + 22}
                            y1={145}
                            x2={x + 100 - 22}
                            y2={145}
                            strokeWidth={running ? 2 : 1}
                            className={cn(
                              i < active
                                ? "stroke-accent"
                                : i === active
                                  ? "stroke-accent/50"
                                  : "stroke-line",
                            )}
                          />
                        )}

                        {subs.map((s) => (
                          <g key={s.title}>
                            <line
                              x1={x}
                              y1={145}
                              x2={x + s.dx}
                              y2={145 + s.dy}
                              strokeWidth={0.5}
                              className="stroke-line"
                            />
                            <circle
                              cx={x + s.dx}
                              cy={145 + s.dy}
                              r={4}
                              className={cn(
                                lit ? "fill-accent" : "fill-muted/30",
                              )}
                            />
                            <text
                              x={x + s.dx}
                              y={145 + s.dy + 14}
                              textAnchor="middle"
                              fontWeight={600}
                              fontSize={7}
                              className={cn(lit ? "fill-ink" : "fill-muted")}
                            >
                              {s.title}
                            </text>
                          </g>
                        ))}

                        {running && (
                          <circle
                            cx={x}
                            cy={145}
                            r={28}
                            className="animate-pulse fill-accent/10"
                          />
                        )}

                        <circle
                          cx={x}
                          cy={145}
                          r={22}
                          strokeWidth={done ? 0 : 1.5}
                          className={cn(
                            done
                              ? "fill-accent"
                              : running
                                ? "fill-accent/15 stroke-accent"
                                : "fill-transparent stroke-line",
                          )}
                        />

                        <text
                          x={x}
                          y={150}
                          textAnchor="middle"
                          fontWeight={700}
                          fontSize={13}
                          className={cn(
                            done
                              ? "fill-canvas"
                              : running
                                ? "fill-accent"
                                : "fill-muted",
                          )}
                        >
                          {done ? "✓" : running ? "●" : i + 1}
                        </text>

                        <text
                          x={x}
                          y={182}
                          textAnchor="middle"
                          fontWeight={600}
                          fontSize={12}
                          className={cn(lit ? "fill-ink" : "fill-muted")}
                        >
                          {step.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="mt-5">
                  <div className="flex h-1.5 overflow-hidden rounded-full bg-line">
                    <div
                      className="rounded-full bg-accent transition-all duration-700"
                      style={{
                        width: reduce
                          ? "100%"
                          : `${((active + 1) / automationSteps.length) * 100}%`,
                      }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-muted">
                    <span>
                      {reduce ? t("complete") : t("inProgress")}
                    </span>
                    <span>
                      {reduce
                        ? "4/4"
                        : `${active + 1}/${automationSteps.length}`}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
