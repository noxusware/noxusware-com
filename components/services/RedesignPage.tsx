"use client";

import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Reveal from "@/components/ui/Reveal";
import Faq from "@/components/page/Faq";
import { ClosingCall, DarkPanel, PageHero, PageSection, PillLink } from "@/components/page/kit";
import { PlainList, StartSteps } from "@/components/services/parts";
import { useText } from "@/hooks/useText";

const inquiry = "/inquiry?topic=website";

/** Same order as `moves` in the text file. */
const addresses = [
  ["/services.php?id=4", "/kitchen-design/"],
  ["/about-our-company.html", "/about/"],
  ["/diwali-offer-2023.html", "/offers/"],
];

export default function RedesignPage() {
  const t = useText("redesign");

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
              <PillLink href="#check" variant="outline">{t.see}</PillLink>
            </>
          }
        />

        <PageSection title={t.waysTitle} lead={t.waysLead}>
          <ul className="grid gap-14 lg:grid-cols-3 lg:gap-10">
            {t.ways.map(([name, when, signs], i) => (
              <li key={name}>
                <Reveal delay={i * 0.06}>
                  <h3 className="text-[clamp(1.8rem,3vw,2.6rem)] font-medium tracking-tight">{name}</h3>
                  <p className="mt-3 max-w-md text-lg leading-snug text-muted lg:min-h-20">{when}</p>
                  <PlainList items={signs} className="mt-6" />
                </Reveal>
              </li>
            ))}
          </ul>
        </PageSection>

        <PageSection id="check" title={t.checkTitle}>
          <ul className="border-b border-line">
            {t.checks.map(([title, body]) => (
              <li
                key={title}
                className="grid gap-2 border-t border-line py-6 md:grid-cols-[1fr_1.3fr] md:items-baseline md:gap-12 md:py-8"
              >
                <h3 className="text-[clamp(1.5rem,2.6vw,2.3rem)] font-medium leading-tight tracking-tight">{title}</h3>
                <p className="max-w-xl text-lg leading-snug text-muted">{body}</p>
              </li>
            ))}
          </ul>
        </PageSection>

        <DarkPanel>
          <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-20">
            <div className="min-w-0">
              <h2 className="display text-[clamp(2.2rem,5vw,4.6rem)]">{t.mapTitle}</h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">{t.mapBody}</p>
            </div>
            <figure className="min-w-0">
              <ul className="rounded-3xl bg-[#f5f5f7] px-6 py-3 text-[#1d1d1f] md:px-8">
                {addresses.map(([from, to], i) => (
                  <li key={from} className="border-b border-black/10 py-5 last:border-b-0">
                    <p className="text-sm text-[#5a5f63]">{t.moves[i]}</p>
                    <dl className="mt-2 grid gap-1 sm:grid-cols-2 sm:gap-6">
                      <div className="min-w-0">
                        <dt className="sr-only">{t.old}</dt>
                        <dd className="break-words text-[#5a5f63] line-through decoration-[#5a5f63]/60">
                          <bdi dir="ltr">{from}</bdi>
                        </dd>
                      </div>
                      <div className="min-w-0">
                        <dt className="sr-only">{t.new}</dt>
                        <dd className="break-words font-semibold">
                          <span aria-hidden="true" className="me-2 inline-block rtl:-scale-x-100">→</span>
                          <bdi dir="ltr">{to}</bdi>
                        </dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ul>
              <figcaption className="mt-4 text-sm text-muted">{t.example}</figcaption>
            </figure>
          </div>
        </DarkPanel>

        <PageSection title={t.launchTitle}>
          <ol className="grid border-s border-line lg:grid-cols-3 lg:border-s-0 lg:border-t">
            {t.launch.map(([title, body], i) => (
              <li key={title} className="relative pb-12 ps-8 last:pb-0 lg:pb-0 lg:pe-10 lg:ps-0 lg:pt-10">
                <span
                  aria-hidden="true"
                  className="absolute -start-[0.44rem] top-2 size-3.5 rounded-full bg-ink lg:-top-[0.44rem] lg:start-0"
                />
                <Reveal delay={i * 0.08}>
                  <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-muted">{body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </PageSection>

        <section className="container-x grid gap-10 border-t border-line py-16 md:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2 className="display text-[clamp(2.2rem,5vw,4.6rem)]">{t.lostTitle}</h2>
            <p className="mt-5 max-w-md text-lg leading-snug text-muted">{t.lostBody}</p>
          </div>
          <div>
            <StartSteps steps={t.lost.map(([title, body]) => ({ title, body }))} />
            <p className="mt-10 max-w-lg border-t border-line pt-5 leading-relaxed text-muted">{t.lostNote}</p>
          </div>
        </section>

        <Faq title={t.faqTitle} items={t.faqs} />

        <ClosingCall title={t.closeTitle} body={t.closeBody} action={<PillLink href={inquiry}>{t.action}</PillLink>} />
      </main>
      <Footer />
    </>
  );
}
