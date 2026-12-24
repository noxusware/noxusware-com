"use client";

import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { DarkPanel, PageHero, PageSection, PillLink } from "@/components/page/kit";
import { useLanguage } from "@/hooks/useLanguage";
import { getCareerText } from "@/lib/pages/career";

const address = "Shree Maa Coop, Viman Nagar, Pune, Maharashtra 411014";

export default function CareerPage() {
  const { lang } = useLanguage();
  const t = getCareerText(lang);
  const jobs = [
    { ...t.developer, topic: "job-developer" },
    { ...t.sales, topic: "job-sales" },
  ];

  return (
    <>
      <Navbar showProductLinks={false} />
      <main className="pb-3 md:pb-5">
        <PageHero
          title={t.title}
          lead={t.lead}
          actions={
            <a
              href="#jobs"
              className="inline-flex min-h-13 items-center gap-2 rounded-full bg-ink px-7 py-3 font-semibold text-canvas transition-transform hover:-translate-y-0.5"
            >
              {t.seeJobs} <span aria-hidden="true">↓</span>
            </a>
          }
        />

        <PageSection id="jobs">
          <h2 className="mb-6 text-lg font-semibold">{t.openJobs}</h2>
          {/* Both cards share the same rows, so pay, duties and buttons line up side by side. */}
          <ul className="grid gap-4 md:gap-5 lg:grid-cols-2 lg:gap-y-0">
            {jobs.map((job) => (
              <li
                key={job.topic}
                className="grid min-w-0 content-start gap-8 rounded-[2rem] border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-accent hover:shadow-[0_24px_60px_-30px_rgb(0_0_0/0.35)] md:p-9 lg:row-span-5 lg:grid-rows-subgrid"
              >
                <div>
                  <p className="text-muted">{t.onSite}</p>
                  <h3 className="display mt-3 text-[clamp(2.1rem,3.9vw,3.9rem)]">{job.title}</h3>
                  <p className="mt-5 text-xl font-semibold text-accent md:text-2xl">{job.pay}</p>
                </div>
                <p className="max-w-xl text-xl leading-snug tracking-tight">{job.summary}</p>
                <div>
                  <h4 className="font-semibold">{t.duties}</h4>
                  <ul className="mt-3">
                    {job.duties.map((duty) => (
                      <li key={duty} className="border-t border-line py-3 leading-snug">
                        {duty}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold">{t.helps}</h4>
                  <p className="mt-2 max-w-xl leading-relaxed text-muted">{job.helps}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <li key={skill} className="rounded-full bg-canvas px-4 py-1.5 text-sm font-medium">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
                <PillLink href={`/inquiry?topic=${job.topic}`} className="justify-center self-end">
                  {t.apply}
                </PillLink>
              </li>
            ))}
          </ul>
          <p className="mt-8 leading-relaxed text-muted">
            <span className="me-3 font-semibold text-ink">{t.where}</span>
            <bdi>{address}</bdi>
          </p>
        </PageSection>

        <DarkPanel>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
            <div className="min-w-0">
              <h2 className="display text-[clamp(2.4rem,5.5vw,5rem)]">{t.howTitle}</h2>
              <PillLink href="/inquiry" variant="light" className="mt-9">
                {t.openForm}
              </PillLink>
              <p className="mt-6 text-muted">
                {t.questions}{" "}
                <a
                  href="mailto:hello@noxusware.com"
                  className="inline-flex min-h-11 items-center text-ink underline underline-offset-4"
                >
                  hello@noxusware.com
                </a>
              </p>
            </div>
            <ol className="min-w-0">
              {t.steps.map((step, i) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] border-t border-line py-7 md:grid-cols-[4rem_minmax(0,1fr)]"
                >
                  <span aria-hidden="true" className="text-2xl font-medium text-muted">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight">{step.title}</h3>
                    <p className="mt-2 max-w-xl text-lg leading-snug text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </DarkPanel>
      </main>
      <Footer />
    </>
  );
}
