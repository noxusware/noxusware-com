"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Accordion from "@/components/ui/Accordion";
import { useLanguage } from "@/hooks/useLanguage";

export default function Faq() {
  const { content } = useLanguage();
  const { faq } = content;
  const items = faq.items.map((f) => ({ title: f.q, body: f.a }));
  return (
    <section id="faq" className="border-t border-line bg-surface/40">
      <div className="section-grid container-x py-24 md:py-32">
        <aside className="section-label">{faq.label}</aside>
        <div>
          <Reveal>
            <SectionHeading title={faq.title} />
          </Reveal>
          <Reveal delay={0.08} className="mt-12">
            <Accordion items={items} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
