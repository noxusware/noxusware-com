"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import PageBuild from "@/components/website/PageBuild";
import { useStill } from "@/hooks/useStill";
import { cn } from "@/lib/utils";

type Props = {
  title: string;
  steps: [title: string, body: string][];
  demo: { label: string; title: string; text: string; button: string };
  rtl: boolean;
};

function Bar({ p, i, count }: { p: MotionValue<number>; i: number; count: number }) {
  const scaleX = useTransform(p, (v) => Math.min(1, Math.max(0, v * count - i)));
  return (
    <span className="h-0.5 flex-1 overflow-hidden rounded-full bg-line">
      <motion.span className="block h-full origin-left bg-accent rtl:origin-right" style={{ scaleX }} />
    </span>
  );
}

/** The page stays on screen and is drawn, designed, built and launched as you scroll. */
function Pinned({ title, steps, demo, rtl }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [step, setStep] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setStep(Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length))));
  });

  return (
    <section ref={ref} id="process" className="relative" style={{ height: `${steps.length * 90 + 100}svh` }}>
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div className="container-x grid gap-6 pt-16 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-16">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold">{title}</h2>
            <ol className="mt-4 grid lg:mt-8">
              {steps.map(([name, body], i) => (
                <li
                  key={name}
                  className={cn(
                    "[grid-area:1/1] transition duration-500 motion-reduce:transition-none",
                    i === step ? "opacity-100" : i < step ? "-translate-y-6 opacity-0" : "translate-y-6 opacity-0",
                  )}
                >
                  <h3 className="display text-[clamp(2rem,min(5vw,9svh),5rem)]">{name}</h3>
                  <p className="mt-3 max-w-md leading-snug text-muted lg:mt-6 lg:text-xl">{body}</p>
                </li>
              ))}
            </ol>
            <div aria-hidden="true" className="mt-5 flex max-w-md gap-2 lg:mt-10">
              {steps.map(([name], i) => (
                <Bar key={name} p={scrollYProgress} i={i} count={steps.length} />
              ))}
            </div>
          </div>
          <div className="min-w-0">
            <PageBuild p={scrollYProgress} demo={demo} rtl={rtl} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** One finished step, for visitors who asked for less motion. */
function StillStep({ step, count, demo, rtl }: { step: number; count: number; demo: Props["demo"]; rtl: boolean }) {
  const p = useMotionValue((step + 0.96) / count);
  return <PageBuild p={p} demo={demo} rtl={rtl} />;
}

export default function Process(props: Props) {
  const still = useStill();
  if (!still) return <Pinned {...props} />;

  return (
    <section id="process" className="container-x scroll-mt-20 py-16 md:py-24">
      <h2 className="display max-w-4xl text-[clamp(2.2rem,5vw,4.6rem)]">{props.title}</h2>
      <ol className="mt-12 grid gap-16">
        {props.steps.map(([name, body], i) => (
          <li key={name} className="grid items-center gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
            <div>
              <h3 className="text-3xl font-semibold tracking-tight">{name}</h3>
              <p className="mt-3 max-w-md text-lg text-muted">{body}</p>
            </div>
            <StillStep step={i} count={props.steps.length} demo={props.demo} rtl={props.rtl} />
          </li>
        ))}
      </ol>
    </section>
  );
}
