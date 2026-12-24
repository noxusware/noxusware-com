"use client";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Link from "@/components/nav/LocalLink";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import type { StageKey } from "@/components/scroll/CardStage";
import SplitText from "@/components/scroll/SplitText";
import { useLanguage } from "@/hooks/useLanguage";
import { getLeedzaStory } from "@/lib/leedza-story";
import { tp } from "@/lib/pages-i18n";
import { getWebsiteDemo } from "@/lib/pages/website-demo";
import { cn } from "@/lib/utils";
import { useStill } from "@/hooks/useStill";

const CardStage = dynamic(() => import("@/components/scroll/CardStage"), { ssr: false });

const wideQuery = "(min-width: 1024px)";
const subscribeWide = (cb: () => void) => {
  const m = window.matchMedia(wideQuery);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

/** Home: the headline over drifting cards, then the products as a large list. */
export default function HomeOpening() {
  const { lang, dir } = useLanguage();
  const reduce = useStill();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  const wide = useSyncExternalStore(subscribeWide, () => window.matchMedia(wideQuery).matches, () => true);
  const list = getLeedzaStory(lang).homeList;

  const site = { ...getWebsiteDemo(lang), rtl: dir === "rtl" };

  const products = [
    { name: "Leedza", body: tp(lang, "aiMarketingBody"), href: "/leedza" },
    { name: tp(lang, "websiteDev"), body: tp(lang, "websitesBody"), href: "/website-development" },
  ];

  useMotionValueEvent(p, "change", (v) => setActive(v < 0.66 ? 0 : 1));

  const keys = useMemo<StageKey[]>(() => {
    const side = wide ? { x: dir === "rtl" ? -0.26 : 0.26 } : { y: -0.16, scale: 1.2 };
    return [
      { from: 0, to: 0.1, layout: "scatter" },
      { from: 0.4, to: 0.56, layout: "posts", tilt: 0.22, ...side },
      // The posts turn over and lock together into one web page.
      { from: 0.84, to: 1, layout: "site", ...(wide ? { x: side.x && side.x * 0.94 } : { y: -0.25, scale: 1.27 }) },
    ];
  }, [wide, dir]);

  const sub = useTransform(p, [0, 0.12], [1, 0]);
  const listOpacity = useTransform(p, [0.3, 0.42], [0, 1]);
  const listY = useTransform(p, [0.28, 0.42], [80, 0]);
  const listEvents = useTransform(p, (v) => (v < 0.35 ? "none" : "auto"));

  /** Reached with the Tab key while still out of sight: go to where it can be seen. */
  const reveal = (link: HTMLElement, at: number) => {
    const section = ref.current;
    if (reduce || !section || !link.matches(":focus-visible")) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + at * (section.offsetHeight - window.innerHeight), behavior: "instant" });
  };

  const items = (
    <>
      <h2 className="mb-6 text-lg font-semibold max-sm:[@media(max-height:780px)]:mb-2">{list}</h2>
      <ul className="grid gap-6 max-sm:[@media(max-height:780px)]:gap-3">
        {products.map((item, i) => {
          const on = reduce || active === i;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onFocus={(e) => reveal(e.currentTarget, i ? 0.9 : 0.56)}
                className={cn("block transition-opacity duration-500", on ? "opacity-100" : "opacity-30")}
              >
                <span
                  className={cn(
                    "display flex max-w-[8em] items-baseline text-[clamp(2.6rem,min(6.4vw,12svh),6.5rem)] transition-colors duration-300",
                    on && "text-accent",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "inline-block overflow-hidden transition-[width] duration-500 rtl:-scale-x-100 rtl:text-left",
                      on ? "w-[1.2em] shrink-0" : "w-0",
                    )}
                  >
                    →
                  </span>
                  <span>{item.name}</span>
                </span>
                <span className="mt-2 block max-w-sm font-medium leading-snug">{item.body}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );

  if (reduce) {
    return (
      <section ref={ref} id="top" className="container-x pb-20 pt-36">
        <h1 className="display text-6xl md:text-8xl">{tp(lang, "weAre")} Noxusware.</h1>
        <p className="mb-20 mt-8 max-w-xl text-lg">{tp(lang, "homeSub")}</p>
        {items}
      </section>
    );
  }

  return (
    <section ref={ref} id="top" className="relative -mt-[76px] h-[480svh] md:-mt-[84px]">
      <div className="sticky top-0 isolate h-svh overflow-hidden bg-canvas">
        <CardStage progress={p} keys={keys} site={site} />
        <h1 className="display container-x absolute inset-x-0 top-28 flex flex-col justify-between text-[clamp(3.2rem,min(9vw,17svh),10rem)] md:top-32 md:flex-row">
          <span>
            <SplitText text={tp(lang, "weAre")} progress={p} from={0.01} to={0.13} leave />
          </span>
          <span className="self-end md:self-auto">
            <SplitText text="Noxusware." progress={p} from={0.01} to={0.13} leave />
          </span>
        </h1>
        <motion.p
          style={{ opacity: sub }}
          className="container-x absolute inset-x-0 bottom-22 min-[1440px]:bottom-10"
        >
          <span className="block w-fit max-w-lg rounded-2xl bg-canvas p-4 text-lg font-medium leading-snug">
            {tp(lang, "homeSub")}
          </span>
        </motion.p>
        <motion.div
          style={{ opacity: listOpacity, y: listY, pointerEvents: listEvents }}
          className="container-x absolute inset-0 flex flex-col pt-24 lg:justify-center lg:pt-16"
        >
          {items}
        </motion.div>
      </div>
    </section>
  );
}
