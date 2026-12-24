"use client";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import type { StageKey } from "@/components/scroll/CardStage";
import SplitText from "@/components/scroll/SplitText";
import { useLanguage } from "@/hooks/useLanguage";
import { LEEDZA_URL } from "@/lib/leedza";
import { getLeedzaCopy } from "@/lib/leedza-i18n";
import { getLeedzaStory } from "@/lib/leedza-story";
import { cn } from "@/lib/utils";
import { useStill } from "@/hooks/useStill";

const CardStage = dynamic(() => import("@/components/scroll/CardStage"), { ssr: false });

/** Scroll progress at which the list of what you get starts and ends. */
const LIST_FROM = 0.46;
const LIST_TO = 0.96;
const LIST_LAYOUTS = ["posts", "ads", "budget", "targets", "images", "share"] as const;
const LIST_TILT = [0.22, 0, 0.12, 0, 0, 0];
const STEP = (LIST_TO - LIST_FROM) / LIST_LAYOUTS.length;

const wideQuery = "(min-width: 1024px)";
const subscribeWide = (cb: () => void) => {
  const m = window.matchMedia(wideQuery);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

function Buttons() {
  const { t, lang } = useLanguage();
  const c = getLeedzaCopy(lang);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={LEEDZA_URL}
        target="_blank"
        rel="noopener"
        className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-canvas transition-transform hover:-translate-y-0.5"
      >
        {t("getStarted")} <span aria-hidden="true" className="rtl:-scale-x-100">→</span>
      </a>
      <a
        href="#platform"
        className="inline-flex h-12 items-center rounded-full border border-line bg-surface px-6 font-semibold text-ink transition-colors hover:border-ink"
      >
        {c.hero.secondary}
      </a>
    </div>
  );
}

function ListItem({
  name,
  index,
  active,
  progress,
}: {
  name: string;
  index: number;
  active: boolean;
  progress: MotionValue<number>;
}) {
  const middle = LIST_FROM + STEP * (index + 0.5);
  const opacity = useTransform(progress, (p) =>
    Math.max(0.16, 1 - (Math.abs(p - middle) / STEP) * 0.32),
  );
  return (
    <motion.li style={{ opacity: active ? 1 : opacity }}>
      <a
        href={`#get-${index + 1}`}
        // Reached with the Tab key while still out of sight: go to where it can be seen.
        onFocus={(e) => {
          if (!e.currentTarget.matches(":focus-visible")) return;
          document.getElementById(`get-${index + 1}`)?.scrollIntoView({ behavior: "instant" });
        }}
        aria-current={active ? "true" : undefined}
        className={cn(
          "inline-flex items-center transition-colors duration-300",
          active ? "text-accent" : "text-ink",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "inline-block overflow-hidden transition-[width,opacity] duration-500 ease-out rtl:-scale-x-100",
            active ? "w-[1.15em] opacity-100" : "w-0 opacity-0",
          )}
        >
          →
        </span>
        {name}
      </a>
    </motion.li>
  );
}

/** The same content without movement, for people who ask their device for less motion. */
function StillOpening() {
  const { lang } = useLanguage();
  const c = getLeedzaCopy(lang);
  return (
    <>
      <section id="top" className="container-x pb-20 pt-36">
        <h1 className="display max-w-4xl text-5xl md:text-7xl">{c.hero.title}</h1>
        <p className="my-8 max-w-xl text-lg leading-relaxed">{c.hero.sub}</p>
        <Buttons />
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-5">
          {["01", "02", "04", "07", "09"].map((n) => (
            <Image key={n} src={`/leedza/cards/${n}.webp`} alt="" width={600} height={800} className="rounded-xl" />
          ))}
        </div>
      </section>
      <section id="platform" className="container-x scroll-mt-24 py-20">
        <h2 className="text-4xl font-medium tracking-[-0.03em] md:text-5xl">{c.get.title}</h2>
        <dl className="mt-10 grid gap-10 md:grid-cols-2">
          {c.get.items.map((item) => (
            <div key={item.title}>
              <dt className="text-xl font-semibold">{item.title}</dt>
              <dd className="mt-2 text-muted">{item.body}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}

function MovingOpening() {
  const { lang, dir } = useLanguage();
  const c = getLeedzaCopy(lang);
  const s = getLeedzaStory(lang);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(-1);
  const wide = useSyncExternalStore(subscribeWide, () => window.matchMedia(wideQuery).matches, () => true);

  useMotionValueEvent(p, "change", (v) => {
    const i = Math.floor((v - LIST_FROM) / STEP);
    setActive(v < LIST_FROM ? -1 : Math.min(i, LIST_LAYOUTS.length - 1));
  });

  const keys = useMemo<StageKey[]>(() => {
    const side = wide ? { x: dir === "rtl" ? -0.25 : 0.25, y: 0 } : { x: 0, y: -0.18 };
    return [
      { from: 0, to: 0.06, layout: "scatter" },
      { from: 0.18, to: 0.28, layout: "ring", tilt: 0.24, y: wide ? -0.13 : -0.12, scale: wide ? 1.1 : 1.3 },
      { from: 0.38, to: 0.41, layout: "wave", tilt: 0.1, y: -0.05, scale: wide ? 1.3 : 2 },
      ...LIST_LAYOUTS.map((layout, i) => ({
        from: LIST_FROM + STEP * i + (i ? STEP * 0.2 : 0),
        to: LIST_FROM + STEP * (i + 1) - STEP * 0.2,
        layout,
        tilt: LIST_TILT[i],
        scale: wide ? 1 : layout === "ads" ? 1 : 1.2,
        ...side,
      })),
      { from: 1, to: 1, layout: "stack", scale: wide ? 1 : 1.4, ...side },
    ];
  }, [wide, dir]);

  const heroText = useTransform(p, [0, 0.07], [1, 0]);
  const heroEvents = useTransform(p, (v) => (v > 0.05 ? "none" : "auto"));
  const startBody = useTransform(p, [0.2, 0.24, 0.31, 0.34], [0, 1, 1, 0]);
  const listOpacity = useTransform(p, [LIST_FROM - 0.04, LIST_FROM], [0, 1]);
  const listY = useTransform(p, [LIST_FROM - 0.05, LIST_FROM], [80, 0]);
  const listEvents = useTransform(p, (v) => (v < LIST_FROM - 0.02 ? "none" : "auto"));
  const textVisible = useTransform(p, (v) => (v < 0.36 ? "visible" : "hidden"));
  const startLeave = useTransform(p, [0.31, 0.35], [1, 0]);

  const big = "display display-hero";

  return (
    <section ref={ref} id="top" className="relative -mt-[76px] h-[950svh] md:-mt-[84px]">
      {/* Places for the menu and list links to land on. */}
      <span id="platform" className="absolute" style={{ top: `${(LIST_FROM + STEP * 0.4) * 850}svh` }} />
      {LIST_LAYOUTS.map((name, i) => (
        <span key={name} id={`get-${i + 1}`} className="absolute" style={{ top: `${(LIST_FROM + STEP * (i + 0.5)) * 850}svh` }} />
      ))}

      <div className="sticky top-0 isolate h-svh overflow-hidden bg-canvas">
        <CardStage progress={p} keys={keys} />

        {/* Light text blended by difference: dark on the page, and still readable over any card. */}
        <motion.div
          style={{ visibility: textVisible }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[62svh] text-[#f5f5f7] mix-blend-difference md:h-[58svh]"
        >
          <h1 className={cn("container-x absolute inset-x-0 top-28 flex flex-col justify-between gap-4 md:top-32 md:flex-row", big)}>
            <span className="max-w-[5.4em]">
              <SplitText text={s.heroStart} progress={p} from={0.005} to={0.07} leave />
            </span>
            <span className={cn("self-end text-end md:self-auto", ["es", "fr"].includes(lang) ? "max-w-[9.4em]" : "max-w-[7.6em]")}>
              <SplitText text={s.heroEnd} progress={p} from={0.005} to={0.07} leave />
            </span>
          </h1>
          <motion.div
            style={{ opacity: startLeave }}
            className="container-x absolute inset-x-0 top-28 flex flex-col items-center text-center md:top-28"
          >
            <h2 className={cn("max-w-[16em]", big)}>
              <SplitText text={s.startTitle} progress={p} from={0.13} to={0.23} />
            </h2>
            <motion.p style={{ opacity: startBody }} className="mt-5 max-w-md text-lg font-medium leading-snug">
              {s.startBody}
            </motion.p>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ opacity: heroText, pointerEvents: heroEvents }}
          onFocus={(e) => {
            if (e.target.matches(":focus-visible")) window.scrollTo({ top: 0, behavior: "instant" });
          }}
          className="container-x absolute inset-x-0 bottom-22 flex flex-col gap-6 min-[1440px]:bottom-10 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-md rounded-2xl bg-canvas p-3 text-base font-medium leading-snug md:p-4">
            {c.hero.sub}
          </p>
          <div>
            <Buttons />
            <p className="mt-3 w-fit rounded-full bg-canvas px-3 py-1 text-sm text-muted">{c.hero.note}</p>
          </div>
        </motion.div>

        <motion.div
          style={{ opacity: listOpacity, y: listY, pointerEvents: listEvents }}
          className="container-x absolute inset-0 pb-8 pt-24 lg:flex lg:items-center lg:pt-28"
        >
          <div>
            <h2 className="mb-4 text-lg font-semibold md:mb-6">{c.get.title}</h2>
            <ul className="display display-list text-[clamp(2rem,min(6vw,10.5svh),6rem)] max-lg:text-[clamp(1.75rem,5.2svh,3rem)]">
              {s.getNames.map((name, i) => (
                <ListItem key={i} name={name} index={i} active={active === i} progress={p} />
              ))}
            </ul>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-22 min-[1440px]:bottom-8 lg:start-auto lg:end-0 lg:w-[38%]">
            {c.get.items.map((item, i) => (
              <p
                key={item.title}
                className={cn(
                  "absolute bottom-0 max-w-sm rounded-2xl bg-canvas/90 p-4 font-medium leading-snug transition-all duration-500",
                  active === i ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                )}
              >
                <span className="block font-semibold text-accent">{item.title}</span>
                {item.body}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function Opening() {
  return useStill() ? <StillOpening /> : <MovingOpening />;
}
