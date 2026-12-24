"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useLanguage } from "@/hooks/useLanguage";
import { samplePlan } from "@/lib/leedza";
import { getLeedzaCopy } from "@/lib/leedza-i18n";
import { getLeedzaStory } from "@/lib/leedza-story";
import { cn } from "@/lib/utils";
import { WeekPicture } from "../Pictures";
import { useStill } from "@/hooks/useStill";

/** A made-up chat about the sample plan. Like the app, it is in English. */
const chat = [
  { me: true, text: "What’s planned for the backpack this week?" },
  { tool: "Leedza, read plan" },
  { text: "A reel and a search ad on Tuesday, a TikTok post on Wednesday and a story on Saturday." },
  { me: true, text: "Draft an ad campaign for it." },
  { tool: "Leedza, save campaign draft" },
  { text: "The draft is saved for you to review. I can’t post it or spend money." },
];

export default function Assistant() {
  const { lang } = useLanguage();
  const s = getLeedzaStory(lang);
  const about = getLeedzaCopy(lang).where.items[3];
  const reduce = useStill();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [shown, setShown] = useState(1);
  const count = reduce ? chat.length : shown;

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setShown(Math.min(chat.length, 1 + Math.floor(v * (chat.length + 0.6))));
  });

  return (
    <section ref={ref} className={cn("relative", !reduce && "h-[330svh]")}>
      <div className={cn("flex items-center", reduce ? "py-20" : "sticky top-0 h-svh overflow-hidden")}>
        <div className="container-x pt-20 lg:pt-16">
          <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
            <h2 className="display max-w-[11em] text-[clamp(2.2rem,min(5vw,9svh),5rem)]">{s.assistantTitle}</h2>
            <p className="max-w-sm leading-snug text-muted">{about.body}</p>
          </div>

          <div lang="en" dir="ltr" className="mt-6 grid gap-5 lg:mt-9 lg:grid-cols-[1fr_1.4fr]">
            <div className="flex h-[25rem] flex-col rounded-3xl border border-line bg-surface p-5 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.3)] max-lg:h-[48svh]">
              <p className="flex items-center gap-2 border-b border-line pb-4 text-sm font-semibold">
                <Image src="/leedza/logo.svg" alt="" width={22} height={22} /> Leedza in your assistant
                <span className="ms-auto font-normal text-muted">{samplePlan.label}</span>
              </p>
              <ul className="flex min-h-0 flex-1 flex-col justify-end gap-3 overflow-hidden pt-3 text-[0.95rem] leading-snug">
                {chat.map((line, i) => (
                  <li
                    key={i}
                    className={cn(
                      "max-w-[88%] transition-all duration-500",
                      i < count ? "translate-y-0 opacity-100" : "hidden translate-y-3 opacity-0",
                      line.me && "self-end rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-canvas",
                      line.tool && "w-fit rounded-full border border-line px-3 py-1 text-xs font-semibold text-accent",
                    )}
                  >
                    {line.tool ? `✓ ${line.tool}` : line.text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative max-lg:hidden">
              <WeekPicture done={0} />
              <div
                className={cn(
                  "absolute -bottom-4 right-6 w-80 rounded-2xl border border-line bg-surface p-5 shadow-2xl transition-all duration-700",
                  count >= 5 ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
                )}
              >
                <p className="text-sm font-semibold text-accent">Draft, not running</p>
                <p className="mt-1 text-lg font-semibold tracking-tight">{samplePlan.product}</p>
                <p className="text-sm text-muted">Waiting for you to review it</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
