"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/hooks/useLanguage";

function ReviewCard({
  quote,
}: {
  quote: { text: string; initials: string; name: string; role: string };
}) {
  return (
    <figure
      className="glow flex w-[340px] shrink-0 flex-col justify-between rounded-2xl border border-line bg-white/[0.02] p-6 md:w-[420px]"
    >
      <blockquote className="text-lg leading-relaxed text-ink">
        “{quote.text}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-sm font-bold">
          {quote.initials}
        </span>
        <cite className="not-italic">
          <span className="block text-sm font-semibold">{quote.name}</span>
          <span className="block text-xs text-muted">{quote.role}</span>
        </cite>
      </figcaption>
    </figure>
  );
}

export default function Customers() {
  const { content } = useLanguage();
  const { customers } = content;
  const quotes = [...customers.quotes, ...customers.quotes];

  return (
    <section id="customers" className="border-t border-line bg-surface/40">
      <div className="section-grid container-x py-24 md:py-32">
        <aside className="section-label">{customers.label}</aside>
        <div>
          <Reveal>
            <SectionHeading tag={customers.tag} title={customers.title} />
          </Reveal>
        </div>
      </div>

      <div className="space-y-6 pb-24 md:pb-32">
        <div className="overflow-hidden">
          <div className="testimonial-track">
            {quotes.map((quote, i) => (
              <ReviewCard key={`left-${i}`} quote={quote} />
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="testimonial-track-reverse">
            {quotes.map((quote, i) => (
              <ReviewCard key={`right-${i}`} quote={quote} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
