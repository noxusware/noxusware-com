import { content } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function Customers() {
  const { customers } = content;
  return (
    <section id="customers" className="border-t border-line bg-surface/40">
      <div className="section-grid container-x py-24 md:py-32">
        <aside className="section-label">{customers.label}</aside>
        <div>
          <Reveal>
            <SectionHeading tag={customers.tag} title={customers.title} />
          </Reveal>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {customers.quotes.map((quote, i) => (
              <Reveal key={quote.initials} delay={i * 0.08}>
                <figure className="glow flex h-full flex-col justify-between rounded-2xl border border-line bg-white/[0.02] p-6">
                  <blockquote className="text-lg leading-relaxed text-ink">
                    “{quote.text}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-sm font-bold">
                      {quote.initials}
                    </span>
                    <cite className="not-italic">
                      <span className="block text-sm font-semibold">
                        {quote.name}
                      </span>
                      <span className="block text-xs text-muted">
                        {quote.role}
                      </span>
                    </cite>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
