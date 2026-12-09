"use client";

import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { useLanguage } from "@/hooks/useLanguage";
import { tp } from "@/lib/pages-i18n";
import { getLegal } from "@/lib/legal-i18n";

export default function PrivacyPage() {
  const { lang } = useLanguage();
  const t = (key: Parameters<typeof tp>[1]) => tp(lang, key);
  const sections = getLegal(lang).privacy;

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <section className="border-b border-line bg-canvas">
          <div className="container-x py-24 md:py-32">
            <span className="section-label">{t("legal")}</span>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-7xl">
              {t("privacyPolicy")}
            </h1>
            <p className="mt-6 text-sm text-muted">{t("lastUpdated")}</p>
          </div>
        </section>

        <section className="container-x max-w-3xl py-16 md:py-20">
          <div className="space-y-10">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-2xl font-semibold tracking-tight">
                  {section.title}
                </h2>
                <p className="mt-3 leading-relaxed text-muted">{section.body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
