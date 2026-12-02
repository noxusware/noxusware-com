import { content } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Accordion from "@/components/ui/Accordion";

export default function Technology() {
  const { technology } = content;
  return (
    <section
      id="technology"
      className="border-t border-line bg-surface/40"
    >
      <div className="section-grid container-x py-24 md:py-32">
        <aside className="section-label">{technology.label}</aside>
        <div>
          <Reveal>
            <SectionHeading
              tag={technology.tag}
              title={technology.title}
              lead={technology.lead}
            />
          </Reveal>
          <Reveal delay={0.08} className="mt-12">
            <Accordion items={technology.modules} />
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href={technology.ctaHref}
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-ink"
            >
              {technology.cta} <span aria-hidden="true">→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
