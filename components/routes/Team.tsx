"use client";

import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Studio from "@/components/team/Studio";
import LightRoom from "@/components/team/LightRoom";
import { ClosingCall, PillLink } from "@/components/page/kit";
import { useLanguage } from "@/hooks/useLanguage";
import { useText } from "@/hooks/useText";
import { getTeamText } from "@/lib/pages/team";

export default function TeamPage() {
  const { lang } = useLanguage();
  const words = useText("words");
  const c = getTeamText(lang);

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <Studio title={c.title} lead={c.lead} />
        <LightRoom role={c.founder} />
        <ClosingCall
          title={words.getInTouch}
          action={<PillLink href="/inquiry">{words.contactUs}</PillLink>}
        />
      </main>
      <Footer />
    </>
  );
}
