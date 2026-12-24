"use client";

import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Reveal from "@/components/ui/Reveal";
import { ClosingCall, DarkPanel, PageHero, PageSection, PillLink } from "@/components/page/kit";
import { StartSteps } from "@/components/services/parts";
import Faq from "@/components/page/Faq";
import { useLanguage } from "@/hooks/useLanguage";
import { getServiceFaqs } from "@/lib/pages/service-faqs";
import { getB2bText, getServicesCommonText } from "@/lib/pages/services";

const inquiry = "/inquiry?topic=b2b";

export default function B2bPage() {
  const { lang } = useLanguage();
  const c = getServicesCommonText(lang);
  const faqs = getServiceFaqs(lang);
  const t = getB2bText(lang);

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <PageHero
          title={t.title}
          lead={t.lead}
          actions={
            <>
              <PillLink href={inquiry}>{c.action}</PillLink>
              <PillLink href="#work" variant="outline">{c.see}</PillLink>
            </>
          }
        />

        {/* The buyer's route: a line across on wide screens, down the side on phones. */}
        <PageSection id="work" title={t.pathTitle}>
          <ol className="grid border-s border-line lg:grid-cols-4 lg:border-s-0 lg:border-t">
            {t.path.map((step, i) => (
              <li key={step.stage} className="relative pb-12 ps-8 last:pb-0 lg:pb-0 lg:pe-8 lg:ps-0 lg:pt-10">
                <span
                  aria-hidden="true"
                  className="absolute -start-[0.44rem] top-2 size-3.5 rounded-full bg-ink lg:-top-[0.44rem] lg:start-0"
                />
                <Reveal delay={i * 0.08}>
                  <p className="text-2xl font-semibold tracking-tight">{step.stage}</p>
                  <h3 className="mt-5 font-semibold lg:mt-10">{step.title}</h3>
                  <p className="mt-1.5 max-w-md leading-relaxed text-muted">{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </PageSection>

        <section className="container-x py-16 md:py-28">
          <Reveal>
            <p className="ms-auto max-w-4xl text-[clamp(1.5rem,2.8vw,2.5rem)] font-medium leading-snug tracking-tight">
              {t.problem}
            </p>
          </Reveal>
        </section>

        <DarkPanel>
          <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
            <div className="min-w-0">
              <h2 className="display text-[clamp(2.2rem,5vw,4.6rem)]">{t.sheetTitle}</h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">{t.sheetBody}</p>
            </div>
            <figure className="min-w-0">
              <dl className="rounded-3xl bg-[#f5f5f7] px-6 py-3 text-[#1d1d1f] md:px-8">
                {t.sheet.map((row) => (
                  <div key={row.label} className="border-b border-black/10 py-4 last:border-b-0">
                    <dt className="text-sm text-[#5a5f63]">{row.label}</dt>
                    <dd className="mt-1 text-lg font-medium leading-snug">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <figcaption className="mt-4 text-sm text-muted">{c.example}</figcaption>
            </figure>
          </div>
        </DarkPanel>

        <PageSection title={c.needTitle}>
          <ul className="grid gap-x-12 gap-y-6 md:grid-cols-2">
            {t.needs.map((need) => (
              <li key={need} className="flex gap-4 text-xl font-medium leading-snug md:text-2xl">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-1 size-6 shrink-0 text-muted"
                >
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
                {need}
              </li>
            ))}
          </ul>
        </PageSection>

        <section className="container-x grid gap-10 border-t border-line py-16 md:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <h2 className="display text-[clamp(2.2rem,5vw,4.6rem)]">{c.startTitle}</h2>
          <StartSteps steps={c.steps} />
        </section>

        <Faq title={faqs.title} items={faqs.b2b} />

        <ClosingCall title={t.closeTitle} body={t.closeBody} action={<PillLink href={inquiry}>{c.action}</PillLink>} />
      </main>
      <Footer />
    </>
  );
}
