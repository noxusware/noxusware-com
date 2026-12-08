import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const values = [
  {
    title: "Clarity",
    body: "We turn complex problems into clear plans and simple, useful products.",
  },
  {
    title: "Ownership",
    body: "We take responsibility for outcomes, not just deliverables.",
  },
  {
    title: "Speed",
    body: "We move fast without cutting corners on quality or reliability.",
  },
  {
    title: "Simplicity",
    body: "We remove friction so businesses can focus on what matters most.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <section className="border-b border-line bg-canvas">
          <div className="container-x py-28 md:py-40">
            <Reveal>
              <span className="section-label">About</span>
              <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl">
                Building the tools behind{" "}
                <em className="font-serif font-normal italic text-accent">
                  modern business.
                </em>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
                NoxusWare builds AI-powered products and online experiences that
                help businesses research, plan, and grow — from marketing to
                their full online footprint.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="section-grid container-x py-24 md:py-32">
          <aside className="section-label">Mission</aside>
          <div>
            <Reveal>
              <SectionHeading
                tag="Why we exist"
                title="Make world-class growth accessible to every business."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
                Most businesses don&apos;t have a full marketing, design, and
                engineering team. We built NoxusWare to close that gap — giving
                growing companies the same clarity, speed, and execution that
                large teams enjoy, without the complexity.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-line bg-surface/40">
          <div className="section-grid container-x py-24 md:py-32">
            <aside className="section-label">Values</aside>
            <div>
              <Reveal>
                <SectionHeading
                  tag="How we work"
                  title="The principles that guide every project."
                />
              </Reveal>
              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                {values.map((value, i) => (
                  <Reveal key={value.title} delay={i * 0.06}>
                    <div className="glow h-full rounded-2xl border border-line bg-canvas p-6">
                      <span className="font-mono text-sm text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-10 text-xl font-semibold">
                        {value.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {value.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="container-x py-24 md:py-32">
            <Reveal>
              <div className="glow rounded-3xl border border-line bg-gradient-to-b from-surface to-canvas px-6 py-16 text-center md:py-24">
                <span className="section-label">Next</span>
                <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl">
                  Want to work with us?
                </h2>
                <a
                  href="/career"
                  className="mt-10 inline-flex h-14 items-center gap-2 rounded-full bg-accent px-8 text-base font-semibold text-canvas shadow-[0_12px_40px_rgba(255,92,26,0.3)] transition-transform hover:-translate-y-0.5"
                >
                  See open roles <span aria-hidden="true">→</span>
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
