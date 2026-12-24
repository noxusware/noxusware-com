"use client";

import Link from "@/components/nav/LocalLink";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Finale from "@/components/scroll/Finale";
import HomeOpening from "@/components/home/HomeOpening";
import LeedzaTeaser from "@/components/home/LeedzaTeaser";
import WhoWeAre from "@/components/home/WhoWeAre";
import { useText } from "@/hooks/useText";

export default function Home() {
  const words = useText("words");

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <HomeOpening />
        <LeedzaTeaser />
        <WhoWeAre />
        <Finale title={words.getInTouch}>
          <Link
            href="/inquiry"
            className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-ink px-8 font-semibold text-canvas transition-transform hover:-translate-y-0.5"
          >
            {words.contactUs} <span aria-hidden="true" className="rtl:-scale-x-100">→</span>
          </Link>
        </Finale>
      </main>
      <Footer />
    </>
  );
}
