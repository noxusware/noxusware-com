"use client";

import Image from "next/image";
import Link from "@/components/nav/LocalLink";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Reveal from "@/components/ui/Reveal";
import { ClosingCall, DarkPanel, PageHero, PageSection, PillLink } from "@/components/page/kit";
import { useLanguage } from "@/hooks/useLanguage";
import { getLeedzaStory } from "@/lib/leedza-story";
import { getAboutText } from "@/lib/pages/about";
import { tp } from "@/lib/pages-i18n";

const address = ["Shree Maa Coop,", "Viman Nagar, Pune,", "Maharashtra 411014"];
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.join(" "))}`;

const arrow = <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>;

export default function AboutPage() {
  const { lang } = useLanguage();
  const c = getAboutText(lang);
  const jobs = [
    { title: tp(lang, "jobDev"), body: c.jobs[0] },
    { title: tp(lang, "jobSales"), body: c.jobs[1] },
  ];

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <PageHero
          title={c.title}
          lead={c.lead}
          actions={
            <>
              <PillLink href="/inquiry">{tp(lang, "contactUs")}</PillLink>
              <PillLink href="#work" variant="outline">{c.seeWork}</PillLink>
            </>
          }
        />

        <PageSection>
          <Reveal className="grid gap-6 border-t border-line pt-8 lg:grid-cols-[1fr_3fr] lg:gap-10">
            <h2 className="text-lg font-semibold">{c.whyTitle}</h2>
            <p className="display display-list max-w-4xl text-[clamp(1.7rem,3.6vw,3.4rem)]">{c.why}</p>
          </Reveal>
          <Reveal className="mt-16 grid gap-6 border-t border-line pt-8 lg:grid-cols-[1fr_3fr] lg:gap-10">
            <h2 className="text-lg font-semibold">{c.nameTitle}</h2>
            <p className="max-w-2xl text-lg leading-relaxed text-muted">{c.nameBody}</p>
          </Reveal>
        </PageSection>

        <div id="work" className="scroll-mt-20">
          <DarkPanel>
            <h2 className="display max-w-4xl text-[clamp(2.2rem,5vw,4.6rem)]">{c.workTitle}</h2>

            <div className="mt-14 grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
              <div className="min-w-0">
                <h3 className="flex items-center gap-3 text-3xl font-semibold tracking-tight">
                  <Image src="/leedza/logo.svg" alt="" width={36} height={36} /> Leedza
                </h3>
                <p className="mt-5 max-w-lg text-lg leading-snug text-muted">{c.leedzaBody}</p>
                <PillLink href="/leedza" variant="light" className="mt-8">
                  {getLeedzaStory(lang).homeSee}
                </PillLink>
              </div>
              <div className="flex justify-center gap-4">
                <Image
                  src="/leedza/cards/07.webp"
                  alt={c.postAlt}
                  width={600}
                  height={800}
                  className="h-auto w-[46%] max-w-56 self-start rounded-2xl"
                />
                <Image
                  src="/leedza/cards/02.webp"
                  alt={c.budgetAlt}
                  width={600}
                  height={800}
                  className="mt-12 h-auto w-[46%] max-w-56 self-start rounded-2xl ring-1 ring-line"
                />
              </div>
            </div>

            <Link
              href="/website-development"
              className="group mt-16 grid gap-4 border-t border-line pt-8 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-12"
            >
              <h3 className="text-3xl font-semibold tracking-tight">
                {c.websites.title}{" "}
                <span className="inline-block transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                  {arrow}
                </span>
              </h3>
              <p className="max-w-md text-lg leading-snug text-muted">{c.websites.body}</p>
            </Link>
          </DarkPanel>
        </div>

        {/* One large word to a line, its meaning beside it. */}
        <PageSection title={c.valuesTitle}>
          <dl>
            {c.values.map((value) => (
              <div
                key={value.title}
                className="grid gap-2 border-t border-line py-7 last:border-b md:grid-cols-[1.3fr_1fr] md:items-center md:gap-12 md:py-9"
              >
                <dt className="display display-list min-w-0 text-[clamp(2rem,6vw,5.4rem)]">{value.title}</dt>
                <dd className="max-w-md text-lg leading-snug text-muted">{value.body}</dd>
              </div>
            ))}
          </dl>
        </PageSection>

        <PageSection>
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <h2 className="text-lg font-semibold">{c.whereTitle}</h2>
              <address className="mt-5 not-italic">
                <p className="text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-tight tracking-tight">
                  {address.map((line) => (
                    <span key={line} className="block">
                      <bdi>{line}</bdi>
                    </span>
                  ))}
                </p>
                <a
                  href="mailto:hello@noxusware.com"
                  className="mt-5 inline-flex min-h-11 items-center text-lg underline decoration-line underline-offset-4 hover:decoration-ink"
                >
                  <bdi>hello@noxusware.com</bdi>
                </a>
              </address>
              <PillLink href={mapUrl} variant="outline" className="mt-5">
                {c.map}
              </PillLink>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="text-lg font-semibold">{c.jobsTitle}</h2>
              <p className="mt-2 text-lg leading-snug text-muted">{c.jobsLead}</p>
              <ul className="mt-6 border-b border-line">
                {jobs.map((job) => (
                  <li key={job.title} className="border-t border-line">
                    <Link href="/career" className="flex items-center justify-between gap-6 py-6">
                      <span className="min-w-0">
                        <span className="block text-2xl font-semibold tracking-tight">{job.title}</span>
                        <span className="mt-1 block leading-relaxed text-muted">{job.body}</span>
                      </span>
                      {arrow}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </PageSection>

        <ClosingCall
          title={c.endTitle}
          body={c.endBody}
          action={<PillLink href="/inquiry">{tp(lang, "contactUs")}</PillLink>}
        />
      </main>
      <Footer />
    </>
  );
}
