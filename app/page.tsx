import Link from "next/link";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <section
          id="top"
          className="relative overflow-hidden border-b border-line bg-canvas"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(128,128,128,0.12),transparent_40%),radial-gradient(circle_at_20%_80%,rgba(128,128,128,0.10),transparent_40%)]"
          />
          <div className="container-x relative py-28 md:py-44">
            <span className="section-label">Company</span>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl">
              We are{" "}
              <em className="font-serif font-normal italic text-accent">
                NoxusWare.
              </em>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              We build AI-powered products and online experiences that help
              modern businesses research, plan, and grow — from marketing to
              their full online footprint.
            </p>
          </div>
        </section>

        <section id="about" className="section-grid container-x py-24 md:py-32">
          <aside className="section-label">About</aside>
          <div>
            <h2 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] md:text-5xl">
              Who we are
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              We started NoxusWare to give growing businesses the strategy and
              execution that usually takes a full marketing, design, and
              engineering team — in one place, without the overhead.
            </p>

            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {[
                {
                  title: "AI marketing",
                  body: "Research, strategy, budgets, and KPIs generated in one pass.",
                },
                {
                  title: "Websites",
                  body: "Clean, fast, production-ready sites that carry your brand.",
                },
                {
                  title: "Execution",
                  body: "We stay through launch and keep improving the plan.",
                },
              ].map((item) => (
                <div key={item.title} className="border-t border-line pt-5">
                  <h3 className="text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="border-t border-line bg-surface/40"
        >
          <div className="container-x py-24 md:py-32">
            <div className="glow rounded-3xl border border-line bg-gradient-to-b from-surface to-canvas px-6 py-16 text-center md:py-24">
              <span className="section-label">Contact</span>
              <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl">
                Get in touch
              </h2>
              <Link
                href="/inquiry"
                className="mt-10 inline-flex h-14 items-center gap-2 rounded-full bg-accent px-8 text-base font-semibold text-canvas shadow-[0_12px_40px_rgba(0,0,0,0.28)] transition-transform hover:-translate-y-0.5"
              >
                Contact us <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
