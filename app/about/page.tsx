"use client";

import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/hooks/useLanguage";
import { tp } from "@/lib/pages-i18n";

export default function AboutPage() {
  const { lang } = useLanguage();
  const t = (key: Parameters<typeof tp>[1]) => tp(lang, key);

  const values = [
    { title: t("valueClarity"), body: t("valueClarityBody") },
    { title: t("valueOwnership"), body: t("valueOwnershipBody") },
    { title: t("valueSpeed"), body: t("valueSpeedBody") },
    { title: t("valueSimplicity"), body: t("valueSimplicityBody") },
  ];

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <section className="border-b border-line bg-canvas">
          <div className="container-x py-28 md:py-40">
            <Reveal>
              <span className="section-label">{t("about")}</span>
              <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl">
                {t("buildingTools")}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
                {t("homeSub")}
              </p>
            </Reveal>
          </div>
        </section>

        <section className="section-grid container-x py-24 md:py-32">
          <aside className="section-label">{t("mission")}</aside>
          <div>
            <Reveal>
              <SectionHeading tag={t("whyWeExist")} title={t("missionTitle")} />
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
                {t("missionBody")}
              </p>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-line bg-surface/40">
          <div className="section-grid container-x py-24 md:py-32">
            <aside className="section-label">{t("values")}</aside>
            <div>
              <Reveal>
                <SectionHeading tag={t("howWeWork")} title={t("valuesTitle")} />
              </Reveal>
              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                {values.map((value, i) => (
                  <Reveal key={value.title} delay={i * 0.06}>
                    <div className="glow h-full rounded-2xl border border-line bg-canvas p-6">
                      <span className="font-mono text-sm text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-10 text-xl font-semibold">
                        {value.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {value.body}
                      </p>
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
              <div className="glow rounded-3xl border border-line bg-gradient-to-b from-surface to-canvas px-6 py-16 text-center md:py-24">
                <span className="section-label">{t("next")}</span>
                <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl">
                  {t("wantToWork")}
                </h2>
                <a
                  href="/career"
                  className="mt-10 inline-flex h-14 items-center gap-2 rounded-full bg-accent px-8 text-base font-semibold text-canvas shadow-[0_12px_40px_rgba(0,0,0,0.28)] transition-transform hover:-translate-y-0.5"
                >
                  {t("seeOpenRoles")} <span aria-hidden="true">→</span>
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
