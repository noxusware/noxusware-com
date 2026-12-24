"use client";

import Link from "@/components/nav/LocalLink";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/hooks/useLanguage";
import { getLeedzaCopy } from "@/lib/leedza-i18n";
import { getLeedzaStory } from "@/lib/leedza-story";

export default function LeedzaTeaser() {
  const { lang } = useLanguage();
  const c = getLeedzaCopy(lang);
  return (
    <section className="px-3 md:px-5">
      <Reveal className="overflow-hidden rounded-[2rem] bg-[#0d0f0e] text-[#f5f5f7]">
        <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:py-24">
          <div className="min-w-0">
            <p className="flex items-center gap-3 font-semibold">
              <Image src="/leedza/logo.svg" alt="" width={32} height={32} /> Leedza
            </p>
            <h2 className="display mt-6 text-[clamp(2.4rem,5.4vw,5.4rem)]">{c.hero.title}</h2>
            <p className="mt-6 max-w-lg text-lg leading-snug text-[#b4bbb7]">{c.hero.sub}</p>
            <Link
              href="/leedza"
              className="mt-9 inline-flex h-13 items-center gap-2 rounded-full bg-[#f5f5f7] px-7 font-semibold text-[#111] transition-transform hover:-translate-y-0.5"
            >
              {getLeedzaStory(lang).homeSee} <span aria-hidden="true" className="rtl:-scale-x-100">→</span>
            </Link>
          </div>
          <div aria-hidden="true" className="relative mx-auto h-[24rem] w-full max-w-sm">
            {["09", "05", "01"].map((n, i) => (
              <Image
                key={n}
                src={`/leedza/cards/${n}.webp`}
                alt=""
                width={600}
                height={800}
                className="absolute left-1/2 top-4 h-[21rem] w-auto rounded-2xl shadow-2xl"
                style={{ transform: `translateX(calc(-50% + ${(i - 1) * 62}px)) rotate(${(i - 1) * 9}deg)` }}
              />
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
