"use client";

import { useRef, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { useInView, useScroll } from "motion/react";
import type { StageKey } from "./CardStage";
import { useStill } from "@/hooks/useStill";

const CardStage = dynamic(() => import("./CardStage"), { ssr: false });
const keys: StageKey[] = [{ from: 0, to: 1, layout: "scatter", y: -0.2 }];

/** The closing screen: a clear headline and button, with the cards drifting underneath. */
export default function Finale({ title, children }: { title: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useStill();
  const near = useInView(ref, { margin: "60% 0px", once: true });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  return (
    <section ref={ref} id="contact" className="relative isolate min-h-[max(100svh,44rem)] overflow-hidden">
      {near && !reduce ? <CardStage progress={scrollYProgress} keys={keys} /> : null}
      <div className="container-x relative flex flex-col items-center pt-32 text-center">
        <h2 className="display max-w-[10em] text-[clamp(2.7rem,min(7.4vw,12svh),7.5rem)]">{title}</h2>
        {children}
      </div>
    </section>
  );
}
