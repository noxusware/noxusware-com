"use client";

import Link from "next/link";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { useLanguage } from "@/hooks/useLanguage";
import { tp } from "@/lib/pages-i18n";

export default function Home() {
  const { lang } = useLanguage();
  const t = (key: Parameters<typeof tp>[1]) => tp(lang, key);

  const offerings = [
    { title: t("aiMarketing"), body: t("aiMarketingBody") },
    { title: t("websites"), body: t("websitesBody") },
    { title: t("execution"), body: t("executionBody") },
  ];

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <section
          id="top"
          className="relative overflow-hidden border-b border-line bg-canvas"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(128,128,128,0.12),transparent_40%),radial-gradient(circle_at_20%_80%,rgba(128,128,128,0.10),transparent_40%)]"
          />
          <div className="container-x relative py-28 md:py-44">
            <span className="section-label">{t("company")}</span>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl">
              {t("weAre")}{" "}
              <em className="font-serif font-normal italic text-accent">
                NoxusWare.
              </em>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              {t("homeSub")}
            </p>
          </div>
        </section>

        <section id="about" className="section-grid container-x py-24 md:py-32">
          <aside className="section-label">{t("about")}</aside>
          <div>
            <h2 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] md:text-5xl">
              {t("whoWeAre")}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              {t("aboutBody")}
            </p>

            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {offerings.map((item) => (
                <div key={item.title} className="border-t border-line pt-5">
                  <h3 className="text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="border-t border-line bg-surface/40"
        >
          <div className="container-x py-24 md:py-32">
            <div className="glow rounded-3xl border border-line bg-gradient-to-b from-surface to-canvas px-6 py-16 text-center md:py-24">
              <span className="section-label">{t("contact")}</span>
              <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl">
                {t("getInTouch")}
              </h2>
              <Link
                href="/inquiry"
                className="mt-10 inline-flex h-14 items-center gap-2 rounded-full bg-accent px-8 text-base font-semibold text-canvas shadow-[0_12px_40px_rgba(0,0,0,0.28)] transition-transform hover:-translate-y-0.5"
              >
                {t("contactUs")} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
