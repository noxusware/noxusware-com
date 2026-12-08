import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Marquee from "@/components/ui/Marquee";

const services = [
  {
    title: "Custom Web Design",
    body: "Editorial, conversion-focused design that makes your brand look sharp and builds trust from the first scroll.",
  },
  {
    title: "Web Development",
    body: "Fast, modern builds with React, Next.js and TypeScript — engineered for performance and easy to maintain.",
  },
  {
    title: "E-commerce",
    body: "Storefronts that turn visitors into buyers, with clean product journeys and reliable checkout flows.",
  },
  {
    title: "SEO & Performance",
    body: "Technical SEO, Core Web Vitals and speed optimization baked in from day one, not bolted on later.",
  },
  {
    title: "CMS & Content",
    body: "Simple content management so your team can update pages without touching code.",
  },
  {
    title: "Maintenance & Support",
    body: "Ongoing updates, monitoring and improvements to keep your site fast, secure and current.",
  },
];

const process = [
  {
    index: "01",
    title: "Discover",
    body: "We learn your business, audience, and goals, then define what success looks like for the website.",
  },
  {
    index: "02",
    title: "Design",
    body: "We create a visual direction and page structures that match your brand and guide users to act.",
  },
  {
    index: "03",
    title: "Develop",
    body: "We build with clean, modular code — responsive, accessible, and optimized for speed.",
  },
  {
    index: "04",
    title: "Launch & Grow",
    body: "We ship, measure, and keep improving so the site keeps working for your business.",
  },
];

const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "WordPress",
  "Shopify",
  "Vercel",
  "Figma",
  "Supabase",
];

export default function WebsiteDevelopmentPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="border-b border-line bg-canvas">
          <div className="container-x py-24 md:py-36">
            <Reveal>
              <span className="section-label">Website Development</span>
              <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl">
                Websites that work as{" "}
                <em className="font-serif font-normal italic text-accent">
                  hard as you do.
                </em>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
                NoxusWare designs and builds fast, modern, conversion-focused
                websites for startups and growing businesses.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="/inquiry"
                  className="inline-flex h-13 items-center gap-2 rounded-full bg-accent px-7 text-base font-semibold text-canvas shadow-[0_12px_40px_rgba(255,92,26,0.3)] transition-transform hover:-translate-y-0.5"
                >
                  Start a project <span aria-hidden="true">→</span>
                </a>
                <a
                  href="#process"
                  className="inline-flex h-13 items-center gap-2 rounded-full border border-line px-7 text-base font-semibold text-ink transition-colors hover:bg-white/5"
                >
                  See our process <span aria-hidden="true">→</span>
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-grid container-x py-24 md:py-32">
          <aside className="section-label">Services</aside>
          <div>
            <Reveal>
              <SectionHeading
                tag="What we do"
                title="Everything you need to launch and grow online."
              />
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, i) => (
                <Reveal key={service.title} delay={i * 0.05}>
                  <div className="glow h-full rounded-2xl border border-line bg-surface p-6">
                    <span className="font-mono text-sm text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-10 text-xl font-semibold">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {service.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="process"
          className="border-t border-line bg-surface/40"
        >
          <div className="section-grid container-x py-24 md:py-32">
            <aside className="section-label">Process</aside>
            <div>
              <Reveal>
                <SectionHeading
                  tag="How we work"
                  title="A clear process, from idea to launch."
                />
              </Reveal>
              <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {process.map((step, i) => (
                  <Reveal key={step.index} delay={i * 0.06}>
                    <div className="h-full rounded-2xl border border-line bg-canvas p-6">
                      <span className="font-mono text-sm text-accent">
                        {step.index}
                      </span>
                      <h3 className="mt-8 text-lg font-semibold">{step.title}</h3>
                      <p className="mt-2 text-sm text-muted">{step.body}</p>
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
              <SectionHeading
                tag="Technology"
                title="Built on a modern, reliable stack."
              />
            </Reveal>
            <Reveal className="mt-10">
              <Marquee items={stack} />
            </Reveal>
          </div>
        </section>

        <section className="border-t border-line bg-surface/40">
          <div className="container-x py-24 md:py-32">
            <Reveal>
              <div className="glow rounded-3xl border border-line bg-gradient-to-b from-surface to-canvas px-6 py-16 text-center md:py-24">
                <span className="section-label">Next</span>
                <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl">
                  Have a project in mind?
                </h2>
                <a
                  href="/inquiry"
                  className="mt-10 inline-flex h-14 items-center gap-2 rounded-full bg-accent px-8 text-base font-semibold text-canvas shadow-[0_12px_40px_rgba(255,92,26,0.3)] transition-transform hover:-translate-y-0.5"
                >
                  Tell us about it <span aria-hidden="true">→</span>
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
