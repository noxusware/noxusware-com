import { content } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Tabs from "@/components/ui/Tabs";

export default function Workflow() {
  const { workflow } = content;

  const tabs = workflow.steps.map((step) => ({
    id: step.index,
    label: step.title,
    content: (
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
            {step.title}
          </h3>
          <p className="mt-3 max-w-xl text-muted">{step.body}</p>
          <a
            href={step.cta.href}
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-ink"
          >
            {step.cta.label} <span aria-hidden="true">→</span>
          </a>
        </div>
        <div
          className={
            step.visual.dark
              ? "rounded-2xl border border-line bg-canvas p-10"
              : "rounded-2xl border border-line bg-white/[0.02] p-10"
          }
        >
          <div className="font-mono text-xs uppercase tracking-wider text-accent">
            {step.visual.label}
          </div>
          <div className="mt-2 text-2xl font-semibold tracking-tight">
            {step.visual.value}
          </div>
        </div>
      </div>
    ),
  }));

  return (
    <section id="workflow" className="border-t border-line">
      <div className="section-grid container-x py-24 md:py-32">
        <aside className="section-label">{workflow.label}</aside>
        <div>
          <Reveal>
            <SectionHeading tag={workflow.tag} title={workflow.title} />
          </Reveal>
          <Reveal delay={0.08} className="mt-12">
            <Tabs items={tabs} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
