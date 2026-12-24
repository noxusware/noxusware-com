"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { PageHero, PillLink } from "@/components/page/kit";
import { useLanguage } from "@/hooks/useLanguage";
import { getLegal, type LegalSection } from "@/lib/legal-i18n";
import { tp } from "@/lib/pages-i18n";
import { cn } from "@/lib/utils";

const EMAIL = "hello@noxusware.com";

/** A paragraph in which our email address is a link. */
function Paragraph({ text }: { text: string }) {
  const [before, after] = text.split(EMAIL);
  return (
    <p>
      {before}
      {after === undefined ? null : (
        <>
          <a href={`mailto:${EMAIL}`} className="font-medium text-ink underline underline-offset-4">
            {EMAIL}
          </a>
          {after}
        </>
      )}
    </p>
  );
}

function JumpLinks({ sections, current }: { sections: LegalSection[]; current?: string }) {
  return (
    <ul>
      {sections.map(({ id, title }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={id === current ? "true" : undefined}
            className={cn(
              "flex min-h-11 items-center py-1.5 leading-snug transition-colors hover:text-ink",
              id === current ? "font-medium text-accent" : "text-muted",
            )}
          >
            {title}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Privacy policy and terms: a list of sections beside one comfortable column of text. */
export default function LegalPage({ doc }: { doc: "privacy" | "terms" }) {
  const { lang } = useLanguage();
  const legal = getLegal(lang);
  const sections = legal[doc];
  const [current, setCurrent] = useState(sections[0].id);

  // The current section is the one crossing a thin band in the upper part of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting);
        if (entry) setCurrent(entry.target.id);
      },
      { rootMargin: "-20% 0px -75% 0px" },
    );
    document.querySelectorAll("[data-legal-section]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <PageHero
          title={tp(lang, doc === "privacy" ? "privacyPolicy" : "termsConditions")}
          lead={tp(lang, "lastUpdated")}
        />

        <div className="container-x grid gap-10 border-t border-line pb-24 pt-8 md:pb-36 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-20 lg:pt-16">
          <details className="border-b border-line pb-2 lg:hidden">
            <summary className="min-h-11 cursor-pointer py-2.5 font-semibold">{legal.onThisPage}</summary>
            <JumpLinks sections={sections} />
          </details>

          <nav
            aria-label={legal.onThisPage}
            data-lenis-prevent
            className="sticky top-28 hidden max-h-[calc(100svh-8rem)] self-start overflow-y-auto lg:block"
          >
            <p className="mb-3 font-semibold">{legal.onThisPage}</p>
            <JumpLinks sections={sections} current={current} />
          </nav>

          <div className="min-w-0 max-w-[42rem]">
            {sections.map(({ id, title, paragraphs }) => (
              <section key={id} id={id} data-legal-section className="scroll-mt-28 pb-12 md:pb-16">
                <h2 className="text-2xl font-semibold leading-tight tracking-tight md:text-3xl">{title}</h2>
                <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
                  {paragraphs.map((text) => (
                    <Paragraph key={text} text={text} />
                  ))}
                </div>
              </section>
            ))}
            <PillLink href={doc === "privacy" ? "/terms" : "/privacy"} variant="outline">
              {tp(lang, doc === "privacy" ? "termsConditions" : "privacyPolicy").replace(/[.。]$/, "")}
            </PillLink>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
