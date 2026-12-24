"use client";

import { useState } from "react";
import Image from "next/image";
import { samplePlan } from "@/lib/leedza";
import { cn } from "@/lib/utils";

type Kind = "Post" | "Reel" | "Ad";
type Item = { kind: Kind; from: number; to?: number; photo: string; title: string; why: string };

/** The bag shop's January: a reel every Tuesday, a post every Thursday, ads when people are ready to spend. */
const items: Item[] = [
  { kind: "Post", from: 1, photo: "bag-post", title: "Where will you take it first?", why: "New-year plans get people talking." },
  { kind: "Ad", from: 4, to: 8, photo: "bag-ad", title: "Back to work, sorted", why: "First week back. People replace old bags." },
  { kind: "Reel", from: 5, photo: "laptop", title: "Pack for work in 20 seconds", why: "Shows that a laptop fits." },
  { kind: "Post", from: 7, photo: "bag-close", title: "Look at the buckles", why: "Close-ups help explain the price." },
  { kind: "Reel", from: 12, photo: "street", title: "One wet commute", why: "January rain shows off waxed canvas." },
  { kind: "Post", from: 14, photo: "bag-blue", title: "Which colour are you?", why: "An easy question that invites comments." },
  { kind: "Reel", from: 19, photo: "bag-shop", title: "What fits inside", why: "Answers a question buyers often ask." },
  { kind: "Post", from: 21, photo: "backpack", title: "From desk to weekend", why: "One bag, two reasons to buy." },
  { kind: "Ad", from: 25, to: 29, photo: "bag-ad", title: "Treat yourself this payday", why: "More budget in payday week." },
  { kind: "Reel", from: 26, photo: "bag-close", title: "How to care for waxed canvas", why: "Useful, so people save it." },
  { kind: "Post", from: 28, photo: "bag-post", title: "Ready for February trips", why: "Leads into next month’s plan." },
];

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
/** The Mondays that start each row. 1 January 2027 is a Friday, so the first row starts on day -3. */
const weeks = [-3, 4, 11, 18, 25];

const chip = "pointer-events-none z-10 mx-0.5 truncate rounded px-1 text-[0.625rem] font-semibold leading-[0.875rem] lg:mx-1 lg:px-2 lg:text-xs lg:leading-5";
const chipColour: Record<Kind, string> = {
  Post: "bg-accent/15 text-accent",
  Reel: "bg-ink/8 text-ink",
  Ad: "bg-accent text-canvas",
};

/** A day's own post or reel comes before the ad that runs through it. */
const on = (day: number) =>
  items.find((i) => i.from === day && !i.to) ?? items.find((i) => i.to && i.from <= day && day <= i.to);

export default function MonthPlan() {
  const [picked, setPicked] = useState(5);
  const item = on(picked) ?? items[0];

  return (
    <div className="flex w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <p className="flex items-baseline justify-between px-4 py-2 text-base font-semibold tracking-tight lg:px-6 lg:py-4 lg:text-xl">
        January 2027 <span className="text-xs font-normal text-muted lg:text-sm">{samplePlan.label}</span>
      </p>
      <div className="grid grid-cols-7 pb-1 text-center text-[0.6875rem] text-muted lg:pb-2 lg:text-xs">
        {weekdays.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      {weeks.map((monday) => (
        <div
          key={monday}
          className="grid h-11 grid-cols-7 grid-rows-[1rem_0.875rem_0.875rem] border-t border-line lg:h-[4.75rem] lg:grid-rows-[1.5rem_1.25rem_1.25rem] lg:gap-y-0.5"
        >
          {weekdays.map((name, col) => {
            const day = monday + col;
            const plan = day > 0 ? on(day) : undefined;
            const box = cn("row-span-3 row-start-1 h-11 text-center text-[0.6875rem] lg:h-[4.75rem] lg:text-xs", col > 0 && "border-s border-line");
            const place = { gridColumn: col + 1 };
            if (!plan) {
              return (
                <span key={name} style={place} className={cn(box, "pt-0.5 text-muted lg:pt-1")}>
                  {day > 0 ? day : null}
                </span>
              );
            }
            return (
              <button
                key={name}
                type="button"
                style={place}
                aria-pressed={day === picked}
                aria-label={`${day} January, ${plan.kind}: ${plan.title}`}
                onClick={() => setPicked(day)}
                className={cn(
                  box,
                  "flex justify-center pt-0.5 font-medium transition-colors lg:pt-1",
                  day === picked ? "bg-accent/8" : "hover:bg-ink/4",
                )}
              >
                <span className={cn("grid h-3.5 min-w-5 place-items-center rounded-full lg:h-5", day === picked && "bg-ink text-canvas")}>
                  {day}
                </span>
              </button>
            );
          })}
          {items
            .filter((i) => i.from >= monday && i.from < monday + 7)
            .map((i) => (
              <span
                key={i.title}
                aria-hidden="true"
                className={cn(chip, chipColour[i.kind], i.to ? "row-start-3" : "row-start-2 text-center")}
                style={{ gridColumn: `${i.from - monday + 1} / span ${(i.to ?? i.from) - i.from + 1}` }}
              >
                {i.to ? `Ad: ${i.title}` : i.kind}
              </span>
            ))}
        </div>
      ))}
      {/* First on phones, where the back-to-top button would cover it at the bottom. */}
      <div aria-live="polite" className="flex items-center gap-3 border-line px-4 py-2 max-lg:-order-1 max-lg:border-b lg:gap-4 lg:border-t lg:px-6 lg:py-4">
        <Image
          src={`/leedza/photos/${item.photo}.webp`}
          alt=""
          width={128}
          height={128}
          className={cn("size-10 shrink-0 rounded-lg object-cover lg:size-16", item.photo === "bag-ad" || item.photo === "bag-shop" ? "object-[50%_25%]" : "object-[50%_60%]")}
        />
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate font-semibold max-lg:text-sm">{item.title}</p>
          <p className="mt-0.5 truncate text-xs text-muted lg:mt-1 lg:text-sm">{item.why}</p>
        </div>
        <p className="shrink-0 text-end text-xs leading-tight text-muted lg:text-sm">
          <b className="block font-semibold text-ink">{item.kind}</b>
          {item.from}
          {item.to ? `–${item.to}` : null} Jan
        </p>
      </div>
    </div>
  );
}
