"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Marquee from "@/components/ui/Marquee";
import { useLanguage } from "@/hooks/useLanguage";

export default function Integrations() {
  const { content } = useLanguage();
  const { integrations } = content;
  return (
    <section id="integrations" className="border-t border-line">
      <div className="section-grid container-x pb-24 pt-24 md:pt-32">
        <aside className="section-label">{integrations.label}</aside>
        <div>
          <Reveal>
            <SectionHeading
              tag={integrations.tag}
              title={integrations.title}
              lead={integrations.lead}
            />
          </Reveal>
        </div>
      </div>
      <Reveal>
        <Marquee items={integrations.items} slow className="pb-24 md:pb-32" />
      </Reveal>
    </section>
  );
}
