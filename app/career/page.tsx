"use client";

import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { useLanguage } from "@/hooks/useLanguage";
import { tp } from "@/lib/pages-i18n";

export default function CareerPage() {
  const { lang } = useLanguage();
  const t = (key: Parameters<typeof tp>[1]) => tp(lang, key);

  const jobs = [
    {
      title: t("jobDev"),
      location: t("onSite"),
      salary: "₹20,000 / month",
      description: t("jobDevDesc"),
      skills: ["HTML & CSS", "JavaScript", "React", "Responsive design", "Git & GitHub"],
    },
    {
      title: t("jobSales"),
      location: t("onSite"),
      salary: "₹10,000 / month + incentives",
      description: t("jobSalesDesc"),
      skills: ["Communication", "Lead generation", "Client relationships", "Negotiation", "Target-driven"],
    },
  ];

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <section className="border-b border-line bg-canvas">
          <div className="container-x py-28 md:py-40">
            <span className="section-label">{t("career")}</span>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl">
              {t("buildWith")}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              {t("careerSub")}
            </p>
          </div>
        </section>

        <section className="container-x py-24 md:py-32">
          <div className="grid gap-6 md:grid-cols-2">
            {jobs.map((job) => (
              <article
                key={job.title}
                className="glow flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-2xl font-semibold tracking-tight">
                      {job.title}
                    </h2>
                    <span className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
                      {job.location}
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-sm text-accent">
                    {job.salary}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {job.description}
                  </p>

                  <div className="mt-6">
                    <div className="font-mono text-xs uppercase tracking-wider text-muted">
                      {t("keySkills")}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {job.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-line bg-canvas px-3 py-1 text-xs text-ink"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <a
                  href="/inquiry"
                  className="mt-8 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent text-sm font-semibold text-canvas transition-transform hover:-translate-y-0.5"
                >
                  {t("applyNow")} <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
