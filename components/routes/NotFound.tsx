"use client";

import Link from "@/components/nav/LocalLink";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { PageHero } from "@/components/page/kit";
import { useLanguage } from "@/hooks/useLanguage";
import { getShellText } from "@/lib/pages/shell";

export default function NotFound() {
  const { lang } = useLanguage();
  const c = getShellText(lang).missing;
  const ways = [
    { label: c.home, href: "/" },
    { label: c.leedza, href: "/leedza" },
    { label: c.contact, href: "/inquiry" },
  ];

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <PageHero title={c.title} lead={c.lead} />
        <ul className="container-x mb-24 divide-y divide-line border-y border-line md:mb-36">
          {ways.map((way) => (
            <li key={way.href}>
              <Link
                href={way.href}
                className="group flex items-center justify-between gap-6 py-6 text-2xl font-medium tracking-tight transition-colors hover:text-accent md:py-8 md:text-4xl"
              >
                <span className="min-w-0">{way.label}</span>
                <span aria-hidden="true" className="rtl:-scale-x-100">
                  <span className="block transition-transform group-hover:translate-x-2">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
