"use client";

import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Reveal from "@/components/ui/Reveal";
import { ClosingCall, DarkPanel, LineList, PageHero, PageSection, PillLink } from "@/components/page/kit";
import Process from "@/components/website/Process";
import { useLanguage } from "@/hooks/useLanguage";
import { tp } from "@/lib/pages-i18n";
import { getWebsiteDevelopmentText } from "@/lib/pages/website-development";
import { getWebsiteDemo } from "@/lib/pages/website-demo";

const inquiry = "/inquiry?topic=website";

const serviceNames = ["service1", "service2", "service3", "service4", "service5", "service6"] as const;

/** Same order as `techGroups` in the text file. */
const tools = [
  ["Figma"],
  ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
  ["WordPress", "Shopify"],
  ["Supabase", "Vercel"],
];

export default function WebsiteDevelopmentPage() {
  const { lang } = useLanguage();
  const text = getWebsiteDevelopmentText(lang);

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <PageHero
          title={tp(lang, "websitesThatWork")}
          lead={text.lead}
          actions={
            <>
              <PillLink href={inquiry}>{tp(lang, "startProject")}</PillLink>
              <PillLink href="#process" variant="outline">
                {tp(lang, "seeProcess")}
              </PillLink>
            </>
          }
        />

        <PageSection title={tp(lang, "servicesTitle")}>
          <ul className="border-b border-line">
            {serviceNames.map((name, i) => (
              <li
                key={name}
                className="grid gap-3 border-t border-line py-7 md:grid-cols-[1.3fr_1fr] md:items-baseline md:gap-12 md:py-9"
              >
                <h3 className="display text-[clamp(1.8rem,3.6vw,3.4rem)]">{tp(lang, name)}</h3>
                <p className="max-w-md text-lg leading-snug text-muted">{text.services[i]}</p>
              </li>
            ))}
          </ul>
        </PageSection>

        <Process title={tp(lang, "processTitle")} steps={text.steps} demo={getWebsiteDemo(lang)} rtl={lang === "ar"} />

        <section className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="display text-[clamp(2.2rem,5vw,4.6rem)]">{text.needTitle}</h2>
            <p className="mt-5 max-w-md text-lg leading-snug text-muted">{text.needLead}</p>
          </div>
          <ul className="grid gap-10 lg:gap-14 lg:pt-3">
            {text.needs.map(([title, body]) => (
              <li key={title}>
                <Reveal>
                  <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
                  <p className="mt-2 max-w-md text-lg leading-snug text-muted">{body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        <DarkPanel>
          <h2 className="display max-w-4xl text-[clamp(2.6rem,7vw,6.5rem)]">{text.getTitle}</h2>
          <div className="mt-14 lg:mt-20">
            <LineList items={text.gets.map(([title, body]) => ({ title, body }))} />
          </div>
          <p className="mt-14 max-w-md text-muted">{text.getNote}</p>
        </DarkPanel>

        <PageSection title={tp(lang, "techTitle")} lead={text.techLead}>
          <dl className="grid gap-9">
            {tools.map((names, i) => (
              <div key={names[0]} className="grid gap-2 md:grid-cols-[14rem_1fr] md:items-baseline md:gap-8">
                <dt className="text-muted">{text.techGroups[i]}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-tight tracking-tight">
                    {names.map((name) => (
                      <li key={name} dir="ltr">
                        {name}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </PageSection>

        <PageSection title={text.faqTitle}>
          <div className="max-w-4xl border-b border-line lg:ms-auto">
            {text.faqs.map(([question, answer]) => (
              <details key={question} className="group border-t border-line">
                <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-5 text-xl font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                  {question}
                  <span
                    aria-hidden="true"
                    className="text-3xl font-normal leading-none text-muted transition-transform group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 text-lg leading-relaxed text-muted">{answer}</p>
              </details>
            ))}
          </div>
        </PageSection>

        <ClosingCall
          title={tp(lang, "projectInMind")}
          body={text.closing}
          action={<PillLink href={inquiry}>{tp(lang, "tellUsAbout")}</PillLink>}
        />
      </main>
      <Footer />
    </>
  );
}
