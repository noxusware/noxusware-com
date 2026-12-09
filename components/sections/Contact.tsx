"use client";

import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/hooks/useLanguage";

export default function Contact() {
  const { content } = useLanguage();
  const { contact } = content;
  return (
    <section id="contact" className="border-t border-line">
      <div className="container-x py-24 md:py-32">
        <Reveal>
          <div className="glow rounded-3xl border border-line bg-gradient-to-b from-surface to-canvas px-6 py-16 text-center md:py-24">
            <span className="section-label">{contact.label}</span>
            <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl">
              {contact.title}
            </h2>
            <a
              href={`mailto:${contact.email}`}
              className="mt-10 inline-flex h-14 items-center gap-2 rounded-full bg-accent px-8 text-base font-semibold text-canvas shadow-[0_12px_40px_rgba(0,0,0,0.28)] transition-transform hover:-translate-y-0.5"
            >
              {contact.cta} <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
