"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/hooks/useLanguage";
import { tp } from "@/lib/pages-i18n";
import { useStill } from "@/hooks/useStill";

function Word({ text, progress, at, step }: { text: string; progress: MotionValue<number>; at: number; step: number }) {
  const opacity = useTransform(progress, [at, at + step * 4], [0.15, 1]);
  return <motion.span style={{ opacity }}>{text} </motion.span>;
}

/** The company text, lighting up word by word as it is read. */
export default function WhoWeAre() {
  const { lang } = useLanguage();
  const reduce = useStill();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const text = tp(lang, "aboutBody");
  const words = text.split(" ");
  const step = 1 / (words.length + 4);
  const offerings = [
    { title: tp(lang, "aiMarketing"), body: tp(lang, "aiMarketingBody") },
    { title: tp(lang, "websites"), body: tp(lang, "websitesBody") },
    { title: tp(lang, "execution"), body: tp(lang, "executionBody") },
  ];

  return (
    <section id="about" className="container-x scroll-mt-20 py-28 md:py-44">
      <h2 className="text-lg font-semibold">{tp(lang, "whoWeAre")}</h2>
      <p ref={ref} className="display mt-7 max-w-6xl text-[clamp(1.9rem,4.3vw,4.2rem)] leading-[1.08]">
        {reduce ? text : words.map((w, i) => <Word key={i} text={w} progress={scrollYProgress} at={i * step} step={step} />)}
      </p>
      <Reveal className="mt-20 grid gap-8 md:grid-cols-3">
        {offerings.map((item) => (
          <div key={item.title} className="border-t border-line pt-5">
            <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{item.body}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
