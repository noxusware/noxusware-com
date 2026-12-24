"use client";

import InquiryForm from "@/components/inquiry/InquiryForm";
import { PageHero, PageSection, PillLink } from "@/components/page/kit";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";
import { useLanguage } from "@/hooks/useLanguage";
import { LEEDZA_EMAIL } from "@/lib/leedza";
import { tp } from "@/lib/pages-i18n";
import { getInquiryText } from "@/lib/pages/inquiry";
import { getWhatsappText } from "@/lib/pages/whatsapp";
import { PHONE, PHONE_SHOWN, whatsappUrl } from "@/lib/social";

const place = encodeURIComponent("Shree Maa Coop, Viman Nagar, Pune, Maharashtra 411014");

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
  const text = getInquiryText(lang);
  const chat = getWhatsappText(lang);

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <PageHero title={tp(lang, "letsTalk")} lead={text.lead} />

        <section className="container-x grid gap-16 pb-16 md:pb-24 lg:grid-cols-[1.7fr_1fr] lg:gap-24">
          <div className="min-w-0">
            <InquiryForm />
          </div>
          <aside className="min-w-0 space-y-12">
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
              <h2 className="text-2xl font-semibold tracking-tight">{chat.title}</h2>
              <p className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                <a
                  href={`tel:${PHONE}`}
                  className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                >
                  <bdi dir="ltr">{PHONE_SHOWN}</bdi>
                </a>
                <a
                  href={whatsappUrl(chat.message)}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                >
                  WhatsApp <span aria-hidden="true">↗</span>
                </a>
              </p>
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
