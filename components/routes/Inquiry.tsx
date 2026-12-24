"use client";

import InquiryForm from "@/components/inquiry/InquiryForm";
import { PageHero, PageSection, PillLink } from "@/components/page/kit";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { useLanguage } from "@/hooks/useLanguage";
import { useText } from "@/hooks/useText";
import { LEEDZA_EMAIL } from "@/lib/leedza";
import { getWhatsappText } from "@/lib/pages/whatsapp";
import { PHONE, PHONE_SHOWN, whatsappUrl } from "@/lib/social";
import { cn } from "@/lib/utils";

const place = encodeURIComponent("Shree Maa Coop, Viman Nagar, Pune, Maharashtra 411014");

const contactButton =
  "inline-flex min-h-13 items-center gap-2.5 rounded-full px-6 py-3 font-semibold transition-transform hover:-translate-y-0.5";

function EmailLink({ address }: { address: string }) {
  return (
    <a
      href={`mailto:${address}`}
      className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
    >
      <bdi>{address}</bdi>
    </a>
  );
}

export default function InquiryPage() {
  const { lang } = useLanguage();
  const words = useText("words");
  const text = useText("inquiry");
  const chat = getWhatsappText(lang);

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <PageHero
          title={words.letsTalk}
          lead={text.lead}
          actions={
            <>
              <a
                href={whatsappUrl(chat.message)}
                target="_blank"
                rel="noopener"
                className={cn(contactButton, "bg-[#1f7a55] text-white")}
              >
                <WhatsAppIcon className="size-6" /> {text.chat}
              </a>
              <a href={`tel:${PHONE}`} className={cn(contactButton, "border border-line bg-surface text-ink")}>
                {text.call} <bdi dir="ltr">{PHONE_SHOWN}</bdi>
              </a>
              <a href="#write" className={cn(contactButton, "border border-line bg-surface text-ink")}>
                {text.write} <span aria-hidden="true">↓</span>
              </a>
            </>
          }
        />

        <section className="container-x grid gap-16 pb-16 md:pb-24 lg:grid-cols-[1.7fr_1fr] lg:gap-24">
          <div id="write" className="min-w-0 scroll-mt-28">
            <InquiryForm />
          </div>
          <aside className="min-w-0 space-y-12">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">{text.nextTitle}</h2>
              <ol className="mt-5 space-y-5">
                {text.next.map((step, i) => (
                  <li key={step} className="flex gap-4 leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-sm font-semibold tabular-nums"
                    >
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">{text.includeTitle}</h2>
              <ul className="mt-5">
                {text.include.map((item) => (
                  <li key={item} className="border-t border-line py-4 leading-relaxed text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">{text.emailTitle}</h2>
              <p className="mt-3">
                <EmailLink address="hello@noxusware.com" />
              </p>
              <p className="mt-4 text-muted">{text.emailLeedza}</p>
              <p>
                <EmailLink address={LEEDZA_EMAIL} />
              </p>
            </div>
          </aside>
        </section>

        <PageSection
          title={text.visit}
          lead={
            <address className="not-italic">
              <bdi>
                Shree Maa Coop, Viman Nagar,
                <br />
                Pune, Maharashtra 411014
              </bdi>
            </address>
          }
        >
          <div className="overflow-hidden rounded-[2rem] border border-line">
            <iframe
              title={text.mapTitle}
              src={`https://www.google.com/maps?q=${place}&output=embed`}
              className="map-dark block h-[min(70svh,34rem)] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <PillLink
            href={`https://www.google.com/maps/search/?api=1&query=${place}`}
            variant="outline"
            className="mt-6"
          >
            {text.directions}
          </PillLink>
        </PageSection>
      </main>
      <Footer />
    </>
  );
}
