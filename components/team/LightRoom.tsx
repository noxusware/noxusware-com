"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useScroll, useTransform } from "motion/react";
import { useStill } from "@/hooks/useStill";
import { founders } from "@/lib/pages/team";
import { cn } from "@/lib/utils";
import { Wall } from "./Studio";

/**
 * A room that holds still while the founders take turns in front of the light: green, then blue.
 * Both names and links are always there; the one whose portrait is showing is lit.
 * With reduced motion nothing is pinned and both stand there together.
 */
export default function LightRoom({ role }: { role: string }) {
  const ref = useRef<HTMLElement>(null);
  const still = useStill();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Just far enough to be out of the frame: half the screen and half a portrait.
  const away = "(50vw + min(38svh, 60vw))";
  const x = [
    useTransform(p, [0.3, 0.68], [`calc(0 * ${away})`, `calc(-1 * ${away})`]),
    useTransform(p, [0.3, 0.68], [`calc(1 * ${away})`, `calc(0 * ${away})`]),
  ];
  // The blue light sweeps in with the second portrait; its soft edge passes between the two.
  const edge = useTransform(p, [0.3, 0.68], [111, -33]);
  const sweep = useMotionTemplate`linear-gradient(to right, transparent ${edge}%, #000 calc(${edge}% + 22%))`;
  const half = "linear-gradient(to right, transparent 39%, #000 61%)";
  const lit = [useTransform(p, [0.42, 0.58], [1, 0.7]), useTransform(p, [0.42, 0.58], [0.7, 1])];

  return (
    <section ref={ref} className={cn("relative text-white", still ? "h-svh" : "h-[260svh]")}>
      <div className="sticky top-0 isolate h-svh overflow-hidden bg-[#053524]">
        <Wall light="#1fa671" dark="#053524" />
        <motion.div
          aria-hidden="true"
          style={still ? { maskImage: half } : { maskImage: sweep }}
          className="absolute inset-0"
        >
          <Wall light="#2a63f6" dark="#071a55" />
        </motion.div>

        {founders.map((person, i) => (
          <motion.div
            key={person.href}
            style={still ? { x: i ? "17%" : "-17%" } : { x: x[i] }}
            className="absolute inset-x-0 bottom-0 flex h-[min(84%,134vw)] max-md:portrait:h-[min(134vw,calc(100svh-14.5rem))] justify-center"
          >
            <Image {...person.photo} alt={person.name} loading="eager" className="h-full w-auto max-w-none shrink-0" />
          </motion.div>
        ))}

        <div dir="ltr" className="container-x absolute inset-x-0 top-28 flex justify-between gap-6 md:top-32 [@media(max-height:500px)]:top-24">
          {founders.map((person, i) => (
            <motion.div key={person.href} style={{ opacity: still ? 1 : lit[i] }} className={cn(i > 0 && "text-right")}>
              <h2 lang="en" className="text-[clamp(1.3rem,2.7vw,2.75rem)] font-medium leading-[1.08] tracking-tight">
                {person.name}
              </h2>
              <p className="mt-1.5">{role}</p>
              <a
                href={person.href}
                aria-label={`LinkedIn: ${person.name}`}
                target="_blank"
                rel="noopener"
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 font-semibold text-black transition-colors duration-300 hover:bg-black hover:text-white"
              >
                LinkedIn
                <span aria-hidden="true">↗</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
