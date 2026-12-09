"use client";

import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { useLanguage } from "@/hooks/useLanguage";
import { tp } from "@/lib/pages-i18n";

export default function BlogPage() {
  const { lang } = useLanguage();
  const t = (key: Parameters<typeof tp>[1]) => tp(lang, key);

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <section className="border-b border-line bg-canvas">
          <div className="container-x py-28 md:py-40">
            <span className="section-label">{t("blog")}</span>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl">
              {t("insightsStories")}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              {t("blogSub")}
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
