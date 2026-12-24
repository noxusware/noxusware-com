"use client";

import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Reveal from "@/components/ui/Reveal";
import { ClosingCall, DarkPanel, LineList, PageHero, PageSection, PillLink } from "@/components/page/kit";
import Process from "@/components/website/Process";
import Faq from "@/components/page/Faq";
import { useLanguage } from "@/hooks/useLanguage";
import { useText } from "@/hooks/useText";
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
  const words = useText("words");
  const text = useText("website");

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <PageHero
          title={words.websitesThatWork}
          lead={text.lead}
          actions={
            <>
              <PillLink href={inquiry}>{words.startProject}</PillLink>
              <PillLink href="#process" variant="outline">
                {words.seeProcess}
              </PillLink>
            </>
          }
        />

        <PageSection title={words.servicesTitle}>
          <ul className="border-b border-line">
            {serviceNames.map((name, i) => (
              <li
                key={name}
                className="grid gap-3 border-t border-line py-7 md:grid-cols-[1.3fr_1fr] md:items-baseline md:gap-12 md:py-9"
              >
                <h3 className="display text-[clamp(1.8rem,3.6vw,3.4rem)]">{words[name]}</h3>
                <p className="max-w-md text-lg leading-snug text-muted">{text.services[i]}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <PillLink href="/ecommerce-website-development" variant="outline">{text.moreShop}</PillLink>
            <PillLink href="/website-redesign" variant="outline">{text.moreRedesign}</PillLink>
          </div>
        </PageSection>

        <Process title={words.processTitle} steps={text.steps} demo={getWebsiteDemo(lang)} rtl={lang === "ar"} />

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

        <PageSection title={words.techTitle} lead={text.techLead}>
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

        <Faq title={text.faqTitle} items={text.faqs} />

        <ClosingCall
          title={words.projectInMind}
          body={text.closing}
          action={<PillLink href={inquiry}>{words.tellUsAbout}</PillLink>}
        />
      </main>
      <Footer />
    </>
  );
}
