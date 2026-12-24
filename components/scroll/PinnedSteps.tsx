"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "@/lib/utils";
import { useStill } from "@/hooks/useStill";

type Item = { title: string; body: string };

/**
 * A scene that stays on screen while its steps go by. `visual` draws the picture for a step;
 * `later` turns true in the second half of the step, so the picture can react.
 */
export default function PinnedSteps({
  id,
  title,
  items,
  visual,
  flip = false,
}: {
  id: string;
  title: string;
  items: Item[];
  visual: (step: number, later: boolean) => ReactNode;
  flip?: boolean;
}) {
  const reduce = useStill();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [half, setHalf] = useState(0);
  const step = Math.floor(half / 2);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setHalf(Math.min(items.length * 2 - 1, Math.max(0, Math.floor(v * items.length * 2))));
  });

  if (reduce) {
    return (
      <section ref={ref} id={id} className="container-x scroll-mt-24 py-20">
        <h2 className="display text-4xl md:text-6xl">{title}</h2>
        <ol className="mt-12 grid gap-16">
          {items.map((item, i) => (
            <li key={item.title} className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-lg text-muted">{item.body}</p>
              </div>
              {visual(i, true)}
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section ref={ref} id={id} className="relative" style={{ height: `${items.length * 85 + 100}svh` }}>
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div className="container-x grid h-full grid-rows-[auto_1fr] gap-5 pb-6 pt-24 lg:h-auto lg:grid-cols-2 lg:grid-rows-1 lg:items-center lg:gap-20 lg:pb-0 lg:pt-16">
          <div className={cn(flip && "lg:order-2")}>
            <h2 className="mb-5 text-lg font-semibold lg:mb-8">{title}</h2>
            <ol className="lg:grid lg:gap-7">
              {items.map((item, i) => {
                const on = i === step;
                return (
                  <li
                    key={item.title}
                    className={cn("transition-opacity duration-500", on ? "opacity-100" : "opacity-25 max-lg:hidden")}
                  >
                    <span
                      className={cn(
                        "inline-block rounded-full border px-3 py-0.5 text-xs font-semibold tabular-nums transition-colors duration-500",
                        on ? "border-accent text-accent" : "border-ink",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="display mt-3 text-[clamp(1.75rem,min(3vw,5.4svh),3rem)] leading-[1.04]">{item.title}</h3>
                    <div
                      className={cn(
                        "grid transition-[grid-template-rows] duration-500 ease-out",
                        on ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                      )}
                    >
                      <p className="max-w-lg overflow-hidden text-muted lg:text-lg">
                        <span className="block pt-3">{item.body}</span>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.21, 0.6, 0.3, 1] }}
            className="min-h-0 min-w-0 max-lg:overflow-hidden"
          >
            {visual(step, half % 2 === 1)}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
