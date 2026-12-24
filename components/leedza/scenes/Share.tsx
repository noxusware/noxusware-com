"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useLanguage } from "@/hooks/useLanguage";
import { samplePlan } from "@/lib/leedza";
import { getLeedzaCopy } from "@/lib/leedza-i18n";
import { getLeedzaStory } from "@/lib/leedza-story";
import { cn } from "@/lib/utils";
import { PlanPicture } from "../Pictures";
import MonthPlan from "./MonthPlan";
import { useStill } from "@/hooks/useStill";

function Preview({ kind }: { kind: number }) {
  if (kind === 0) {
    return (
      <div className="w-full max-w-xl max-sm:[@media(max-height:780px)]:[zoom:0.8]">
        <p className="mb-3 w-fit rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold">
          Shared plan, waiting for approval
        </p>
        <PlanPicture />
      </div>
    );
  }
  if (kind === 1) {
    return (
      <div className="aspect-[1/1.3] h-[min(62svh,36rem)] rotate-2 rounded-lg bg-white p-7 text-[#1d1d1f] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.5)] max-lg:h-[42svh] max-lg:p-4">
        <div className="flex h-full flex-col">
          <p className="flex justify-between text-xs text-[#5a5f63]">
            {samplePlan.shop} <span>{samplePlan.label}</span>
          </p>
          <p className="mt-3 text-2xl font-semibold leading-none tracking-tight lg:text-3xl">{samplePlan.product}</p>
          <Image src="/leedza/photos/backpack.webp" alt="" width={840} height={1120} className="mt-4 min-h-0 w-full flex-1 rounded object-cover" />
          <ul className="mt-4 grid grid-cols-3 gap-3 text-xs">
            {samplePlan.months.map((m) => (
              <li key={m.name} className="border-t-2 border-[#1e6b52] pt-2">
                <b className="block text-sm">{m.budget}</b>
                {m.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }
  return <MonthPlan />;
}

export default function Share() {
  const { lang } = useLanguage();
  const s = getLeedzaStory(lang);
  const about = getLeedzaCopy(lang).get.items[5];
  const reduce = useStill();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [kind, setKind] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => setKind(Math.min(2, Math.max(0, Math.floor(v * 3)))));

  return (
    <section ref={ref} className={cn("relative", !reduce && "h-[280svh]")}>
      <div className={cn("flex items-center", reduce ? "py-20" : "sticky top-0 h-svh overflow-hidden")}>
        <div className="container-x grid gap-7 pt-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:pt-12">
          <div>
            <h2 className="display text-[clamp(2.5rem,min(6vw,11svh),6rem)]">
              {s.shareTitle}
              <span className="block">
                <span aria-hidden="true" className="inline-block rtl:-scale-x-100">
                  →
                </span>{" "}
                {s.shareEnd}
              </span>
            </h2>
            <div className="mt-7 flex w-fit gap-1 rounded-full bg-surface p-1 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)]">
              {s.shareNames.map((name, i) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={kind === i}
                  onClick={() => setKind(i)}
                  className={cn(
                    "min-h-11 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300",
                    kind === i ? "bg-ink text-canvas" : "text-muted hover:text-ink",
                  )}
                >
                  {name}
                </button>
              ))}
            </div>
            <p className="mt-6 max-w-sm leading-snug text-muted">{about.body}</p>
          </div>
          <div lang="en" dir="ltr" className="flex justify-center max-lg:h-[46svh] max-lg:items-start max-lg:overflow-hidden">
            <Preview kind={kind} />
          </div>
        </div>
      </div>
    </section>
  );
}
