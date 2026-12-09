"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

const sizeClasses: Record<string, string> = {
  lg: "sm:col-span-2 lg:col-span-2",
  md: "sm:col-span-1 lg:col-span-1",
  sm: "sm:col-span-1 lg:col-span-1",
};

export default function Platform() {
  const { content } = useLanguage();
  const { platform } = content;
  return (
    <section id="platform" className="border-t border-line bg-surface/40">
      <div className="section-grid container-x py-24 md:py-32">
        <aside className="section-label">{platform.label}</aside>
        <div>
          <Reveal>
            <SectionHeading
              tag={platform.tag}
              title={platform.title}
              lead={platform.lead}
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {platform.cells.map((cell, i) => (
              <Reveal
                key={cell.index}
                delay={i * 0.05}
                className={cn("h-full", sizeClasses[cell.size])}
              >
                <article
                  className={cn(
                    "glow flex h-full flex-col justify-between rounded-2xl border border-line p-6",
                    cell.dark ? "bg-canvas" : "bg-white/[0.02]",
                  )}
                >
                  <span className="font-mono text-sm text-accent">
                    {cell.index}
                  </span>
                  <div className="mt-16">
                    <h3 className="text-xl font-semibold tracking-tight">
                      {cell.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {cell.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <a
              href={platform.ctaHref}
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-ink"
            >
              {platform.cta} <span aria-hidden="true">→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
