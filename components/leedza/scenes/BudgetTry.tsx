"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/hooks/useLanguage";
import { samplePlan } from "@/lib/leedza";
import { getLeedzaStory } from "@/lib/leedza-story";
import { cn } from "@/lib/utils";

const photos = ["backpack", "bells", "beanie", "chai"];
const shades = ["bg-[#2f7f64]", "bg-[#5fbf98]", "bg-[#c6f3df]"];
const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

/** Visitors move a budget and see how the sample plan would split it. */
export default function BudgetTry() {
  const { lang } = useLanguage();
  const s = getLeedzaStory(lang);
  const [product, setProduct] = useState(0);
  const [budget, setBudget] = useState(4500);

  return (
    <section className="px-3 py-10 md:px-5">
      <Reveal className="rounded-[2rem] bg-[#0d0f0e] text-[#f5f5f7]">
        <div className="container-x grid gap-10 py-14 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16">
          <div className="min-w-0">
            <h2 className="display text-[clamp(2.5rem,min(6vw,11svh),6rem)]">{s.tryTitle}</h2>
            <p className="mt-5 max-w-lg text-lg leading-snug text-[#b4bbb7]">{s.tryBody}</p>

            <div lang="en" dir="ltr" className="mt-8 flex flex-wrap gap-1 rounded-3xl bg-white/10 p-1 sm:w-fit sm:rounded-full">
              {samplePlan.products.map((p, i) => (
                <button
                  key={p.name}
                  type="button"
                  aria-pressed={product === i}
                  onClick={() => setProduct(i)}
                  className={cn(
                    "min-h-11 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors",
                    product === i ? "bg-[#f5f5f7] text-[#111]" : "hover:bg-white/10",
                  )}
                >
                  {p.name}
                </button>
              ))}
            </div>

            <label className="mt-7 block max-w-xl">
              <span className="flex items-baseline justify-between font-semibold">
                {s.tryLabel}
                <span className="text-3xl tabular-nums">{money(budget)}</span>
              </span>
              <input
                type="range"
                min={600}
                max={12000}
                step={100}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="mt-1 h-11 w-full accent-[#5fbf98]"
              />
            </label>

            <ol lang="en" dir="ltr" className="mt-7 grid h-52 max-w-xl grid-cols-3 items-end gap-2">
              {samplePlan.months.map((m, i) => (
                <li
                  key={m.name}
                  className={cn("flex flex-col justify-between rounded-2xl p-3 md:p-4", i ? "text-[#0d2a20]" : "text-white", shades[i])}
                  style={{ height: `${m.share * 2.5}%` }}
                >
                  <span className="text-xl font-semibold tabular-nums md:text-2xl">{money((budget * m.share) / 100)}</span>
                  <span className="text-xs font-semibold md:text-sm">
                    Month {i + 1}, {m.share}%
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-[#b4bbb7]">{s.tryNote}</p>
          </div>

          <div className="relative mx-auto aspect-[3/4] w-full max-w-[26rem] overflow-hidden rounded-3xl max-lg:hidden">
            {photos.map((name, i) => (
              <Image
                key={name}
                src={`/leedza/photos/${name}.webp`}
                alt={product === i ? samplePlan.products[i].name : ""}
                width={840}
                height={1120}
                className={cn(
                  "absolute inset-0 h-full w-full object-cover transition-all duration-700",
                  product === i ? "scale-100 opacity-100" : "scale-110 opacity-0",
                )}
              />
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
