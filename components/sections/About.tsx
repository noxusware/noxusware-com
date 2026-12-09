"use client";

import Reveal from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";
import { useLanguage } from "@/hooks/useLanguage";

export default function About() {
  const { content } = useLanguage();
  const { about } = content;
  return (
    <section id="approach" className="section-grid container-x py-24 md:py-32">
      <aside className="section-label">{about.label}</aside>
      <div>
        <Reveal>
          <Tag>{about.tag}</Tag>
          <p className="mt-6 max-w-3xl text-3xl font-medium leading-[1.15] tracking-[-0.03em] md:text-5xl">
            An AI marketing platform for businesses that want{" "}
            <em className="font-serif italic text-accent">
              growth without the guesswork
            </em>{" "}
            — it researches the business, builds the strategy, and stays through
            execution.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-8">
            {about.points.map((point, i) => (
              <Reveal key={point.index} delay={i * 0.08}>
                <div className="flex gap-5">
                  <span className="font-mono text-sm text-accent">
                    {point.index}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">{point.title}</h3>
                    <p className="mt-2 text-muted">{point.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="glow rounded-2xl border border-line bg-surface p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-muted">
                    {about.plan.label}
                  </div>
                  <h3 className="mt-1 text-lg font-bold">
                    {about.plan.company}
                  </h3>
                </div>
                <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
                  {about.plan.status}
                </span>
              </div>
              <div className="mt-6 divide-y divide-line">
                {about.plan.rows.map((row) => (
                  <div key={row.label} className="py-4">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      {row.label}
                    </div>
                    {row.bar ? (
                      <div className="mt-2">
                        <div className="flex h-2 gap-0.5 overflow-hidden rounded-full bg-white/5">
                          <span
                            className="bg-accent"
                            style={{ width: `${row.bar.core}%` }}
                          />
                          <span
                            className="bg-violet"
                            style={{ width: `${row.bar.social}%` }}
                          />
                          <span
                            className="bg-ink/30"
                            style={{ width: `${row.bar.testing}%` }}
                          />
                        </div>
                        <div className="mt-2 flex gap-4 text-xs text-muted">
                          <span>Core {row.bar.core}%</span>
                          <span>Social {row.bar.social}%</span>
                          <span>Testing {row.bar.testing}%</span>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-1 font-semibold">{row.value}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
