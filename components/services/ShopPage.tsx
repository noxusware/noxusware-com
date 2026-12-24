"use client";

import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Reveal from "@/components/ui/Reveal";
import Faq from "@/components/page/Faq";
import { ClosingCall, DarkPanel, LineList, PageHero, PageSection, PillLink } from "@/components/page/kit";
import { CheckList } from "@/components/services/parts";
import { useText } from "@/hooks/useText";

const inquiry = "/inquiry?topic=website";

export default function ShopPage() {
  const t = useText("shop");

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <PageHero
          title={t.title}
          lead={t.lead}
          actions={
            <>
              <PillLink href={inquiry}>{t.action}</PillLink>
              <PillLink href="#order" variant="outline">{t.see}</PillLink>
            </>
          }
        />

        <div id="order" className="scroll-mt-24">
          <DarkPanel>
            <h2 className="display max-w-4xl text-[clamp(2.6rem,7vw,6.5rem)]">{t.orderTitle}</h2>
            <p className="mt-6 max-w-xl text-lg leading-snug text-muted">{t.orderLead}</p>
            <ol className="mt-14 border-b border-line lg:mt-20">
              {t.order.map(([step, buyer, site]) => (
                <li key={step} className="grid gap-6 border-t border-line py-8 lg:grid-cols-[1.1fr_1fr_1.4fr] lg:gap-12 lg:py-10">
                  <h3 className="text-[clamp(1.7rem,3vw,2.6rem)] font-medium leading-tight tracking-tight">{step}</h3>
                  <p className="leading-relaxed text-muted">
                    <span className="mb-1 block font-medium text-ink">{t.buyer}</span>
                    {buyer}
                  </p>
                  <p className="leading-relaxed text-muted">
                    <span className="mb-1 block font-medium text-ink">{t.site}</span>
                    {site}
                  </p>
                </li>
              ))}
            </ol>
          </DarkPanel>
        </div>

        <PageSection title={t.chooseTitle} lead={t.chooseLead}>
          <ul className="grid gap-14 lg:grid-cols-3 lg:gap-10">
            {t.choose.map(([name, suits, costs, care], i) => (
              <li key={name}>
                <Reveal delay={i * 0.06}>
                  <h3 className="text-[clamp(1.8rem,3vw,2.6rem)] font-medium tracking-tight">{name}</h3>
                  <dl className="mt-6">
                    {[
                      [t.suits, suits],
                      [t.costs, costs],
                      [t.care, care],
                    ].map(([label, value]) => (
                      <div key={label} className="border-t border-line py-4">
                        <dt className="text-sm text-muted">{label}</dt>
                        <dd className="mt-1 text-lg leading-snug">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              </li>
            ))}
          </ul>
        </PageSection>

        <section className="container-x py-16 md:py-28">
          <Reveal className="ms-auto max-w-4xl">
            <h2 className="text-[clamp(1.9rem,3.6vw,3.2rem)] font-medium leading-tight tracking-tight">{t.catalogueTitle}</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{t.catalogueBody}</p>
            <PillLink href="/b2b-online-services" variant="outline" className="mt-8">
              {t.catalogueLink}
            </PillLink>
          </Reveal>
        </section>

        <PageSection title={t.needTitle} className="border-t border-line">
          <CheckList items={t.needs} />
        </PageSection>

        <PageSection title={t.testTitle} lead={t.testLead}>
          <LineList items={t.tests.map(([title, body]) => ({ title, body }))} />
        </PageSection>

        <Faq title={t.faqTitle} items={t.faqs} />

        <ClosingCall title={t.closeTitle} body={t.closeBody} action={<PillLink href={inquiry}>{t.action}</PillLink>} />
      </main>
      <Footer />
    </>
  );
}
