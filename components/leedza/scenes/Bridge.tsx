"use client";

import { Fragment, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useLanguage } from "@/hooks/useLanguage";
import { getLeedzaStory } from "@/lib/leedza-story";
import { useStill } from "@/hooks/useStill";

const photos = ["laptop", "beanie", "bells"];

/** One very large line that slides past, with product photos between the words. */
export default function Bridge() {
  const { lang, dir } = useLanguage();
  const { bridge } = getLeedzaStory(lang);
  const reduce = useStill();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0.1, 0.9], dir === "rtl" ? ["-70%", "70%"] : ["40%", "-90%"]);

  if (reduce) {
    return (
      <section ref={ref} className="container-x py-20">
        <p className="display text-5xl">{bridge.join(" ")}</p>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[200svh]">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <motion.p style={{ x }} className="display flex shrink-0 items-center gap-[0.28em] whitespace-nowrap text-[clamp(4rem,13vw,13rem)]">
          {bridge.map((part, i) => (
            <Fragment key={part}>
              {part}
              {photos[i] ? (
                <Image
                  src={`/leedza/photos/${photos[i]}.webp`}
                  alt=""
                  width={840}
                  height={1120}
                  className="h-[1.15em] w-auto rounded-[0.12em] odd:-rotate-3 even:rotate-3"
                />
              ) : null}
            </Fragment>
          ))}
        </motion.p>
      </div>
    </section>
  );
}
