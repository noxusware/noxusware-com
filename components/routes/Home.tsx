"use client";

import Link from "@/components/nav/LocalLink";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Finale from "@/components/scroll/Finale";
import HomeOpening from "@/components/home/HomeOpening";
import LeedzaTeaser from "@/components/home/LeedzaTeaser";
import WhoWeAre from "@/components/home/WhoWeAre";
import { useLanguage } from "@/hooks/useLanguage";
import { tp } from "@/lib/pages-i18n";

export default function Home() {
  const { lang } = useLanguage();

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <HomeOpening />
        <LeedzaTeaser />
        <WhoWeAre />
        <Finale title={tp(lang, "getInTouch")}>
          <Link
            href="/inquiry"
            className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-ink px-8 font-semibold text-canvas transition-transform hover:-translate-y-0.5"
          >
            {tp(lang, "contactUs")} <span aria-hidden="true" className="rtl:-scale-x-100">→</span>
          </Link>
        </Finale>
      </main>
      <Footer />
    </>
  );
}
