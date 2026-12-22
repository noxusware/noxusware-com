"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import { LEEDZA_EMAIL, LEEDZA_URL, leedzaPlans } from "@/lib/leedza";
import { getLeedzaCopy } from "@/lib/leedza-i18n";
import { PlanPicture, PostPicture, ProductsPicture, WeekPicture } from "./Pictures";

const stepPictures = [ProductsPicture, WeekPicture, PostPicture];

function GetStarted() {
  const { t } = useLanguage();
  return (
    <a
      href={LEEDZA_URL}
      target="_blank"
      rel="noopener"
      className="inline-flex h-13 items-center rounded-full bg-accent px-7 text-base font-semibold text-canvas transition-transform hover:-translate-y-0.5"
    >
      {t("getStarted")}
    </a>
  );
}

function Section({
  id,
  title,
  lead,
  tinted,
  children,
}: {
  id: string;
  title: string;
  lead?: string;
  tinted?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-16 border-t border-line", tinted && "bg-surface/40")}
    >
      <div className="container-x py-20 md:py-28">
        <h2 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-[-0.03em] md:text-5xl">
          {title}
        </h2>
        {lead ? <p className="mt-4 text-lg text-muted">{lead}</p> : null}
        <Reveal className="mt-12">{children}</Reveal>
      </div>
    </section>
  );
}

export default function LeedzaPage() {
  const { lang, t } = useLanguage();
  const c = getLeedzaCopy(lang);

  return (
    <main>
      <section id="top" className="bg-canvas">
        <div className="container-x grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <p className="flex items-center gap-3 font-semibold">
              <Image src="/leedza/logo.svg" alt="" width={36} height={36} className="h-9 w-9" />
              {c.byline}
            </p>
            <h1 className="mt-7 text-4xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl xl:text-6xl">
              {c.hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{c.hero.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <GetStarted />
              <a
                href="#workflow"
                className="inline-flex h-13 items-center rounded-full border border-line px-7 text-base font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                {c.hero.secondary}
              </a>
            </div>
            <p className="mt-4 text-sm text-muted">{c.hero.note}</p>
          </div>
          <PlanPicture />
        </div>
      </section>

      <Section id="workflow" title={c.how.title} tinted>
        <ol className="grid gap-16 md:gap-24">
          {c.how.steps.map((step, i) => {
            const StepPicture = stepPictures[i];
            return (
              <li key={i} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <div className={cn("min-w-0", i === 1 && "lg:order-2")}>
                  <h3 className="text-2xl font-semibold leading-snug tracking-tight md:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{step.body}</p>
                </div>
                <StepPicture />
              </li>
            );
          })}
        </ol>
      </Section>

      <Section id="platform" title={c.get.title}>
        <dl className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          {c.get.items.map((item) => (
            <div key={item.title}>
              <dt className="text-xl font-semibold tracking-tight">{item.title}</dt>
              <dd className="mt-2 max-w-lg leading-relaxed text-muted">{item.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="channels" title={c.where.title} tinted>
        <dl className="divide-y divide-line border-y border-line">
          {c.where.items.map((item) => (
            <div key={item.title} className="grid gap-2 py-6 md:grid-cols-[16rem_1fr] md:gap-8">
              <dt className="text-xl font-semibold tracking-tight">{item.title}</dt>
              <dd className="max-w-2xl leading-relaxed text-muted">{item.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="customers" title={c.who.title}>
        <div className="grid gap-10 md:grid-cols-3">
          {c.who.items.map((item) => (
            <div key={item.title} className="border-t border-line pt-5">
              <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="pricing" title={c.pricing.title} lead={c.pricing.lead} tinted>
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {leedzaPlans.map((plan, i) => {
            // The last plan (Agency) is a wide card under the others.
            const wide = i === leedzaPlans.length - 1;
            return (
              <li
                key={plan.name}
                className={cn(
                  "flex flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent",
                  wide &&
                    "sm:col-span-2 md:flex-row md:items-center md:justify-between md:gap-8 xl:col-span-4",
                )}
              >
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{plan.name}</h3>
                  <p className="mt-3">
                    <span className="text-4xl font-semibold tracking-tight">{plan.price}</span>{" "}
                    <span className="text-muted">{c.pricing.perMonth}</span>
                  </p>
                </div>
                <ul className={cn("mb-8 mt-6 grid gap-3", wide && "md:my-0 md:flex-1")}>
                  {c.pricing.plans[i].map((line) => (
                    <li key={line} className="flex gap-3 leading-relaxed text-muted">
                      <span aria-hidden="true" className="font-bold text-accent">
                        ✓
                      </span>
                      {line}
                    </li>
                  ))}
                </ul>
                <a
                  href={LEEDZA_URL}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${t("getStarted")}, ${plan.name}`}
                  className={cn(
                    "inline-flex h-12 items-center justify-center rounded-full px-7 font-semibold transition-colors",
                    i === 0
                      ? "bg-accent text-canvas hover:bg-ink"
                      : "border border-line text-ink hover:border-accent hover:bg-accent hover:text-canvas",
                    !wide && "mt-auto",
                  )}
                >
                  {t("getStarted")}
                </a>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-sm text-muted">{c.pricing.note}</p>
      </Section>

      <Section id="faq" title={c.faq.title}>
        <div className="max-w-3xl divide-y divide-line border-y border-line">
          {c.faq.items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="text-2xl font-normal text-accent transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="contact" title={c.end.title} lead={c.end.body} tinted>
        <GetStarted />
        <p className="mt-6 text-sm text-muted">
          {c.end.questions}{" "}
          <a
            href={`mailto:${LEEDZA_EMAIL}`}
            dir="ltr"
            className="text-accent underline underline-offset-4"
          >
            {LEEDZA_EMAIL}
          </a>
        </p>
      </Section>
    </main>
  );
}
