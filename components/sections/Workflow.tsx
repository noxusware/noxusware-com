"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export default function Workflow() {
  const { content } = useLanguage();
  const { workflow } = content;
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const idx = Math.min(
      workflow.steps.length - 1,
      Math.max(0, Math.floor(value * workflow.steps.length)),
    );
    setActive((prev) => (prev === idx ? prev : idx));
  });

  const step = workflow.steps[active];

  return (
    <section ref={ref} id="workflow" className="border-t border-line">
      <div className="h-[400vh]">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="container-x w-full">
            <div className="mb-12 flex items-end justify-between">
              <div>
                <span className="section-label">{workflow.label}</span>
                <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl md:text-6xl">
                  {workflow.title}
                </h2>
              </div>
              <span className="font-mono text-sm text-muted">
                {step.index} / {String(workflow.steps.length).padStart(2, "0")}
              </span>
            </div>

            <div className="grid gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16">
              <div className="relative hidden h-[480px] lg:block">
                <div className="absolute bottom-[12.5%] left-5 top-[12.5%] w-px bg-line" />
                <motion.div
                  className="absolute left-5 top-[12.5%] w-px bg-accent"
                  style={{ height: `${active * 25}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 20 }}
                />
                <div className="relative grid h-full grid-rows-4">
                  {workflow.steps.map((s, i) => (
                    <div key={s.index} className="flex items-center gap-5">
                      <span
                        className={cn(
                          "z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border font-mono text-xs shadow-lg transition-all duration-300",
                          active === i
                            ? "scale-110 border-accent bg-accent text-canvas"
                            : "border-line bg-canvas text-muted",
                        )}
                      >
                        {s.index}
                      </span>
                      <span
                        className={cn(
                          "text-base transition-colors duration-300",
                          active === i
                            ? "font-semibold text-ink"
                            : "text-muted",
                        )}
                      >
                        {s.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
                <motion.div
                  key={`copy-${active}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <span className="font-mono text-sm text-accent">
                    Step {step.index}
                  </span>
                  <h3 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-muted">{step.body}</p>
                  <a
                    href={step.cta.href}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-ink"
                  >
                    {step.cta.label} <span aria-hidden="true">→</span>
                  </a>
                </motion.div>

                <motion.div
                  key={`visual-${active}`}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className={cn(
                    "glow rounded-2xl border border-line p-10",
                    step.visual.dark ? "bg-canvas" : "bg-white/[0.02]",
                  )}
                >
                  <div className="font-mono text-xs uppercase tracking-wider text-accent">
                    {step.visual.label}
                  </div>
                  <div className="mt-2 text-2xl font-semibold tracking-tight">
                    {step.visual.value}
                  </div>
                  <div
                    className="mt-8 h-2 w-full overflow-hidden rounded-full bg-white/5"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-accent to-violet"
                      style={{ width: `${(active + 1) * 25}%` }}
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
