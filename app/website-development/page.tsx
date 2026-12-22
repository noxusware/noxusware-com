"use client";

import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Marquee from "@/components/ui/Marquee";
import { useLanguage } from "@/hooks/useLanguage";
import { tp } from "@/lib/pages-i18n";

export default function WebsiteDevelopmentPage() {
  const { lang } = useLanguage();
  const t = (key: Parameters<typeof tp>[1]) => tp(lang, key);

  const services = [
    { title: t("service1"), body: t("service1Body") },
    { title: t("service2"), body: t("service2Body") },
    { title: t("service3"), body: t("service3Body") },
    { title: t("service4"), body: t("service4Body") },
    { title: t("service5"), body: t("service5Body") },
    { title: t("service6"), body: t("service6Body") },
  ];

  const process = [
    { index: "01", title: t("process1"), body: t("process1Body") },
    { index: "02", title: t("process2"), body: t("process2Body") },
    { index: "03", title: t("process3"), body: t("process3Body") },
    { index: "04", title: t("process4"), body: t("process4Body") },
  ];

  const stack = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "WordPress", "Shopify", "Vercel", "Figma", "Supabase"];

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <section className="border-b border-line bg-canvas">
          <div className="container-x py-24 md:py-36">
            <Reveal>
              <span className="section-label">{t("websiteDev")}</span>
              <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl">
                {t("websitesThatWork")}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
                {t("websiteDevSub")}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="/inquiry"
                  className="inline-flex h-13 items-center gap-2 rounded-full bg-accent px-7 text-base font-semibold text-canvas shadow-[0_12px_40px_rgba(0,0,0,0.28)] transition-transform hover:-translate-y-0.5"
                >
                  {t("startProject")} <span aria-hidden="true">→</span>
                </a>
                <a
                  href="#process"
                  className="inline-flex h-13 items-center gap-2 rounded-full border border-line px-7 text-base font-semibold text-ink transition-colors hover:bg-white/5"
                >
                  {t("seeProcess")} <span aria-hidden="true">→</span>
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-grid container-x py-24 md:py-32">
          <aside className="section-label">{t("services")}</aside>
          <div>
            <Reveal>
              <SectionHeading tag={t("whatWeDo")} title={t("servicesTitle")} />
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, i) => (
                <Reveal key={service.title} delay={i * 0.05}>
                  <div className="glow h-full rounded-2xl border border-line bg-surface p-6">
                    <span className="font-mono text-sm text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-10 text-xl font-semibold">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {service.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="border-t border-line bg-surface/40">
          <div className="section-grid container-x py-24 md:py-32">
            <aside className="section-label">{t("process")}</aside>
            <div>
              <Reveal>
                <SectionHeading tag={t("howWeWork")} title={t("processTitle")} />
              </Reveal>
              <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {process.map((step, i) => (
                  <Reveal key={step.index} delay={i * 0.06}>
                    <div className="h-full rounded-2xl border border-line bg-canvas p-6">
                      <span className="font-mono text-sm text-accent">
                        {step.index}
                      </span>
                      <h3 className="mt-8 text-lg font-semibold">{step.title}</h3>
                      <p className="mt-2 text-sm text-muted">{step.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="container-x py-24 md:py-32">
            <Reveal>
              <SectionHeading tag={t("technology")} title={t("techTitle")} />
            </Reveal>
            <Reveal className="mt-10">
              <Marquee items={stack} />
            </Reveal>
          </div>
        </section>

        <section className="border-t border-line bg-surface/40">
          <div className="container-x py-24 md:py-32">
            <Reveal>
              <div className="glow rounded-3xl border border-line bg-gradient-to-b from-surface to-canvas px-6 py-16 text-center md:py-24">
                <span className="section-label">{t("next")}</span>
                <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl">
                  {t("projectInMind")}
                </h2>
                <a
                  href="/inquiry"
                  className="mt-10 inline-flex h-14 items-center gap-2 rounded-full bg-accent px-8 text-base font-semibold text-canvas shadow-[0_12px_40px_rgba(0,0,0,0.28)] transition-transform hover:-translate-y-0.5"
                >
                  {t("tellUsAbout")} <span aria-hidden="true">→</span>
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
