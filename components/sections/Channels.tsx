"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/hooks/useLanguage";

export default function Channels() {
  const { content } = useLanguage();
  const { channels } = content;
  return (
    <section id="channels" className="border-t border-line">
      <div className="section-grid container-x py-24 md:py-32">
        <aside className="section-label">{channels.label}</aside>
        <div>
          <Reveal>
            <SectionHeading
              tag={channels.tag}
              title={channels.title}
              lead={channels.lead}
            />
          </Reveal>
          <div className="mt-12 divide-y divide-line border-y border-line">
            {channels.items.map((item, i) => (
              <Reveal key={item.index} delay={i * 0.05}>
                <div className="group flex flex-col gap-2 py-6 transition-colors hover:bg-white/[0.02] md:flex-row md:items-baseline md:gap-8">
                  <span className="font-mono text-sm text-accent">
                    {item.index}
                  </span>
                  <h3 className="text-2xl font-semibold tracking-tight md:w-48 md:shrink-0">
                    {item.title}
                  </h3>
                  <p className="max-w-2xl text-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
