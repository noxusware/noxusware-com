"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useStill } from "@/hooks/useStill";
import { founders } from "@/lib/pages/team";
import { cn } from "@/lib/utils";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

/** A studio wall lit from behind the person, with a little film grain so the light has no bands. */
export function Wall({ light, dark, className }: { light: string; dark: string; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("absolute inset-0", className)}
      style={{ background: `radial-gradient(75% 80% at 50% 62%, ${light}, ${dark})` }}
    >
      <div className="absolute inset-0 bg-[url(/team/grain.webp)] bg-[length:180px] opacity-[0.07]" />
    </div>
  );
}

/** The opening scene: both founders as black outlines in a studio, the company name standing in front of them. */
export default function Studio({ title, lead }: { title: string; lead: string }) {
  const ref = useRef<HTMLElement>(null);
  const still = useStill();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // The nearer something stands, the faster it leaves.
  const back = useTransform(p, [0, 1], ["0%", still ? "0%" : "16%"]);
  const front = useTransform(p, [0, 1], ["0%", still ? "0%" : "8%"]);
  const word = useTransform(p, [0, 1], ["0%", still ? "0%" : "-28%"]);
  const enter = (delay: number, y: number) => ({
    initial: still ? (false as const) : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: still ? { duration: 0 } : { duration: 1.1, delay, ease },
  });
  const [one, two] = founders;

  return (
    <section
      ref={ref}
      className="relative isolate -mt-[76px] h-[calc(100svh+12px)] min-h-[36rem] [@media(max-height:500px)]:min-h-0 overflow-hidden bg-[#4b4f4d] text-white md:-mt-[84px] md:h-[calc(100svh+20px)]"
    >
      <Wall light="#979c99" dark="#3d413f" />

      <motion.div style={{ y: back }} className="absolute inset-x-0 bottom-0 h-[min(62%,108vw)] md:h-[min(71%,61vw)]">
        <motion.div {...enter(0.15, 60)} className="absolute bottom-0 h-full max-md:right-[-14vw] md:left-[49%]">
          <Image {...two.outline} alt="" preload className="h-full w-auto max-w-none" />
        </motion.div>
      </motion.div>
      <motion.div style={{ y: front }} className="absolute inset-x-0 bottom-0 h-[min(58%,100vw)] md:h-[min(69%,59vw)]">
        <motion.div {...enter(0, 60)} className="absolute bottom-0 h-full max-md:left-[-20vw] md:right-[46%]">
          <Image {...one.outline} alt="" preload className="h-full w-auto max-w-none" />
        </motion.div>
      </motion.div>

      <div className="container-x absolute inset-x-0 top-28 flex flex-col gap-4 md:top-32 md:flex-row md:items-start md:justify-between">
        <h1 className="max-w-[11em] [@media(max-height:500px)]:max-w-[7em] text-balance text-[clamp(1.75rem,2.7vw,2.75rem)] font-medium leading-[1.08] tracking-tight">{title}</h1>
        <p className="max-w-[17rem] [@media(max-height:500px)]:max-w-[13rem] leading-snug md:pt-1.5">{lead}</p>
      </div>

      <motion.div style={{ y: word }} className="absolute inset-x-0 bottom-0">
        <motion.p
          {...enter(0.3, 120)}
          aria-hidden="true"
          lang="en"
          dir="ltr"
          className="select-none whitespace-nowrap pe-[1.3vw] text-center text-[21.4vw] font-medium leading-[0.86] tracking-[-0.055em]"
        >
          Noxusware
        </motion.p>
      </motion.div>
    </section>
  );
}
