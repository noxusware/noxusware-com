"use client";

import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import { LEEDZA_EMAIL, LEEDZA_URL, leedzaPlans } from "@/lib/leedza";
import { getLeedzaCopy } from "@/lib/leedza-i18n";
import Finale from "@/components/scroll/Finale";
import PinnedSteps from "@/components/scroll/PinnedSteps";
import Assistant from "./scenes/Assistant";
import Bridge from "./scenes/Bridge";
import BudgetTry from "./scenes/BudgetTry";
import Film from "./scenes/Film";
import Opening from "./scenes/Opening";
import PhonePreview from "./scenes/PhonePreview";
import Share from "./scenes/Share";
import { PostPicture, ProductsPicture, WeekPicture } from "./Pictures";

function GetStarted() {
  const { t } = useLanguage();
  return (
    <a
      href={LEEDZA_URL}
      target="_blank"
      rel="noopener"
      className="inline-flex h-13 items-center rounded-full bg-ink px-7 text-base font-semibold text-canvas transition-transform hover:-translate-y-0.5"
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
      className={cn("scroll-mt-16", tinted && "bg-surface/50")}
    >
      <div className="container-x py-20 md:py-28">
        <h2 className="display max-w-4xl text-[clamp(2.5rem,6vw,5.5rem)]">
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
      <Opening />

      <Bridge />
      <Film />

      <PinnedSteps id="workflow" title={c.how.title} items={c.how.steps} flip visual={(step, later) => {
        if (step === 0) return <ProductsPicture />;
        if (step === 1) return <WeekPicture done={later ? 2 : 1} />;
        return <PostPicture approved={later} />;
      }} />

      <BudgetTry />
      <Assistant />

      <PinnedSteps
        id="channels"
        title={c.where.title}
        items={c.where.items}
        visual={(step) => <PhonePreview step={step} />}
      />

      <Share />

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
          {c.faq.items.map((item, i) => (
            <details key={i} name="questions" open={i === 0} className="group">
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

      <Finale title={c.end.title}>
        <p className="mb-7 mt-5 max-w-md text-lg font-medium leading-snug">{c.end.body}</p>
        <GetStarted />
        <p className="mt-4 rounded-full bg-canvas px-3 py-1 text-sm text-muted">
          {c.end.questions}{" "}
          <a href={`mailto:${LEEDZA_EMAIL}`} dir="ltr" className="text-accent underline underline-offset-4">
            {LEEDZA_EMAIL}
          </a>
        </p>
      </Finale>
    </main>
  );
}
