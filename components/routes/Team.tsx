"use client";

import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Studio from "@/components/team/Studio";
import LightRoom from "@/components/team/LightRoom";
import { ClosingCall, PillLink } from "@/components/page/kit";
import { useLanguage } from "@/hooks/useLanguage";
import { getTeamText } from "@/lib/pages/team";
import { tp } from "@/lib/pages-i18n";

export default function TeamPage() {
  const { lang } = useLanguage();
  const c = getTeamText(lang);

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <Studio title={c.title} lead={c.lead} />
        <LightRoom role={c.founder} />
        <ClosingCall
          title={tp(lang, "getInTouch")}
          action={<PillLink href="/inquiry">{tp(lang, "contactUs")}</PillLink>}
        />
      </main>
      <Footer />
    </>
  );
}
