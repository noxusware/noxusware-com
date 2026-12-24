"use client";

import { useRef } from "react";
import Link from "@/components/nav/LocalLink";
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
  const { lang, content } = useLanguage();
  const reduce = useStill();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const text = tp(lang, "aboutBody");
  const words = text.split(" ");
  const step = 1 / (words.length + 4);
  const services = content.nav.product.groups.find((group) =>
    group.items.some((item) => item.href === "/website-development"),
  );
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
      {services ? (
        <Reveal className="mt-20 md:mt-28">
          <h3 className="text-lg font-semibold">{services.topic}</h3>
          <ul className="mt-5 border-b border-line">
            {services.items.map((item) => (
              <li key={item.href} className="border-t border-line">
                <Link
                  href={item.href}
                  className="group flex items-center justify-between gap-6 py-5 text-2xl font-medium tracking-tight transition-colors hover:text-accent md:py-7 md:text-4xl"
                >
                  <span className="min-w-0">{item.label}</span>
                  <span aria-hidden="true" className="rtl:-scale-x-100">
                    <span className="block transition-transform group-hover:translate-x-2">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      ) : null}
    </section>
  );
}
