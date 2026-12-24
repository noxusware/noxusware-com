"use client";

import Image from "next/image";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Reveal from "@/components/ui/Reveal";
import { ClosingCall, DarkPanel, PageHero, PageSection, PillLink } from "@/components/page/kit";
import { PlainList, StartSteps } from "@/components/services/parts";
import Faq from "@/components/page/Faq";
import { useLanguage } from "@/hooks/useLanguage";
import { getServiceFaqs } from "@/lib/pages/service-faqs";
import { getServicesCommonText, getSocialText } from "@/lib/pages/services";
import { cn } from "@/lib/utils";

const inquiry = "/inquiry?topic=social";
const days = Array.from({ length: 28 }, (_, i) => i + 1);
/** Days with a picture post. Each photo appears once. */
const photos: Record<number, string> = { 2: "backpack", 6: "bells", 11: "street", 16: "chai", 20: "beanie", 25: "laptop" };
const textDays = [4, 9, 13, 18, 23, 27];

export default function SocialPage() {
  const { lang } = useLanguage();
  const c = getServicesCommonText(lang);
  const faqs = getServiceFaqs(lang);
  const t = getSocialText(lang);

  const calendar = (
    <figure>
      <div aria-hidden="true" className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {days.map((day) => (
          <div
            key={day}
            className={cn(
              "relative aspect-[3/4] overflow-hidden rounded-lg border border-line text-xs font-medium",
              textDays.includes(day) ? "bg-accent text-canvas" : "bg-surface text-muted",
            )}
          >
            {photos[day] ? (
              <Image src={`/leedza/photos/${photos[day]}.webp`} alt="" width={160} height={214} className="size-full object-cover" />
            ) : (
              <span className="absolute start-1.5 top-1">{day}</span>
            )}
          </div>
        ))}
      </div>
      <figcaption className="mt-4 text-sm text-muted">{c.example}</figcaption>
    </figure>
  );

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
          media={calendar}
        />

        <PageSection id="work" title={t.workTitle} lead={t.problem}>
          <ul className="border-b border-line">
            {t.works.map((work) => (
              <li key={work.title} className="border-t border-line py-8 md:py-10">
                <Reveal className="grid gap-4 md:grid-cols-[1.4fr_1fr] md:items-center md:gap-12">
                  <h3 className="display text-[clamp(2.2rem,6vw,5.4rem)]">{work.title}</h3>
                  <p className="max-w-md leading-relaxed text-muted">{work.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </PageSection>

        <DarkPanel>
          <h2 className="display text-[clamp(2.2rem,5vw,4.6rem)]">{t.splitTitle}</h2>
          <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-16">
            <div>
              <h3 className="mb-5 text-xl font-semibold text-accent">{t.weTitle}</h3>
              <PlainList items={t.we} />
            </div>
            <div>
              <h3 className="mb-5 text-xl font-semibold">{c.needTitle}</h3>
              <PlainList items={t.you} />
            </div>
          </div>
        </DarkPanel>

        <PageSection title={c.startTitle}>
          <StartSteps steps={c.steps} row />
        </PageSection>

        <Faq title={faqs.title} items={faqs.social} />

        <ClosingCall title={t.closeTitle} body={t.closeBody} action={<PillLink href={inquiry}>{c.action}</PillLink>} />
      </main>
      <Footer />
    </>
  );
}
