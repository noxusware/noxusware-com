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
          <div className="border-b border-line">
            {jobs.map((job, i) => (
              <details key={job.topic} open={i === 0} className="group border-t border-line">
                <summary className="grid list-none grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 gap-y-4 py-8 md:py-10 [&::-webkit-details-marker]:hidden">
                  <h3 className="display text-[clamp(2.1rem,6vw,5.4rem)] transition-colors duration-300 group-open:text-accent">
                    {job.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="grid size-11 place-items-center rounded-full border border-line text-2xl leading-none transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none md:size-14"
                  >
                    +
                  </span>
                  <span className="col-span-2 flex flex-wrap gap-x-8 gap-y-1 text-lg">
                    <span className="font-semibold">{job.pay}</span>
                    <span className="text-muted">{t.onSite}</span>
                  </span>
                </summary>

                <div className="grid gap-12 pb-14 pt-2 lg:grid-cols-[1.35fr_1fr] lg:gap-20 lg:pb-20">
                  <div className="min-w-0">
                    <p className="max-w-2xl text-2xl leading-snug tracking-tight md:text-3xl">{job.summary}</p>
                    <h4 className="mt-10 font-semibold">{t.duties}</h4>
                    <ul className="mt-4 max-w-2xl">
                      {job.duties.map((duty) => (
                        <li key={duty} className="border-t border-line py-4 text-lg leading-snug">
                          {duty}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="min-w-0">
                    <h4 className="font-semibold">{t.helps}</h4>
                    <p className="mt-3 leading-relaxed text-muted">{job.helps}</p>
                    <ul className="mt-5 grid gap-2 text-lg">
                      {job.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                    <dl className="mt-10 grid gap-6 border-t border-line pt-6">
                      <div>
                        <dt className="font-semibold">{t.where}</dt>
                        <dd className="mt-1 leading-relaxed text-muted">
                          <bdi>{address}</bdi>
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold">{t.pay}</dt>
                        <dd className="mt-1 text-muted">{job.pay}</dd>
                      </div>
                    </dl>
                    <PillLink href={`/inquiry?topic=${job.topic}`} className="mt-10">
                      {t.apply}
                    </PillLink>
                  </div>
                </div>
              </details>
            ))}
          </div>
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
