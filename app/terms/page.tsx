import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

const sections = [
  {
    title: "Acceptance of Terms",
    body: "By accessing or using NoxusWare's website and services, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please do not use our services.",
  },
  {
    title: "Description of Services",
    body: "NoxusWare provides AI-powered strategy, marketing automation, website development, and related services. We may update, modify, or discontinue any part of our services at any time without prior notice.",
  },
  {
    title: "Use of Services",
    body: "You agree to use our website and services only for lawful purposes and in a way that does not infringe the rights of others or restrict their use and enjoyment of the services.",
  },
  {
    title: "Intellectual Property",
    body: "All content, branding, logos, and materials on this website are owned by NoxusWare or its licensors and are protected by applicable intellectual property laws. You may not copy, reproduce, or reuse them without prior written permission.",
  },
  {
    title: "Third-Party Links",
    body: "Our website may contain links to third-party websites or services that we do not own or control. We are not responsible for the content, privacy practices, or availability of those third-party services.",
  },
  {
    title: "Disclaimer of Warranties",
    body: "Our services are provided on an \"as is\" and \"as available\" basis without warranties of any kind, whether express or implied, including but not limited to merchantability, fitness for a particular purpose, or non-infringement.",
  },
  {
    title: "Limitation of Liability",
    body: "To the fullest extent permitted by law, NoxusWare shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of our services.",
  },
  {
    title: "Governing Law",
    body: "These Terms & Conditions are governed by and construed in accordance with the laws of the jurisdiction in which NoxusWare operates, without regard to its conflict of law provisions.",
  },
  {
    title: "Changes to Terms",
    body: "We may update these Terms & Conditions from time to time. Continued use of the website after changes are posted means you accept the updated terms.",
  },
  {
    title: "Contact Us",
    body: "If you have any questions about these Terms & Conditions, please contact us at hello@noxusware.com.",
  },
];

export default function TermsPage() {
  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <section className="border-b border-line bg-canvas">
          <div className="container-x py-24 md:py-32">
            <span className="section-label">Legal</span>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-7xl">
              Terms &{" "}
              <em className="font-serif font-normal italic text-accent">
                Conditions.
              </em>
            </h1>
            <p className="mt-6 text-sm text-muted">Last updated: December 2026</p>
          </div>
        </section>

        <section className="container-x max-w-3xl py-16 md:py-20">
          <div className="space-y-10">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-2xl font-semibold tracking-tight">
                  {section.title}
                </h2>
                <p className="mt-3 leading-relaxed text-muted">{section.body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
