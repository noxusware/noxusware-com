import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

const sections = [
  {
    title: "Information We Collect",
    body: "We may collect information you provide directly, such as your name, email address, phone number, company name, and inquiry details when you contact us or use our services.",
  },
  {
    title: "How We Use Information",
    body: "We use the information to respond to inquiries, provide and improve our services, personalize your experience, and communicate with you about relevant updates and offers.",
  },
  {
    title: "Sharing of Information",
    body: "We do not sell your personal information. We may share information with trusted service providers who help us operate our website and deliver our services, and when required by law.",
  },
  {
    title: "Cookies and Tracking",
    body: "Our website may use cookies and similar technologies to improve your experience and analyze usage. You can control cookies through your browser settings.",
  },
  {
    title: "Data Security",
    body: "We take reasonable measures to protect your information from unauthorized access, disclosure, or loss. However, no method of transmission over the internet is completely secure.",
  },
  {
    title: "Data Retention",
    body: "We retain personal information only for as long as necessary to fulfill the purposes described in this policy, unless a longer retention period is required by law.",
  },
  {
    title: "Third-Party Links",
    body: "Our website may link to third-party websites that have their own privacy practices. We are not responsible for the content or privacy practices of those sites.",
  },
  {
    title: "Children's Privacy",
    body: "Our services are not directed to children under the age of 13, and we do not knowingly collect personal information from children.",
  },
  {
    title: "Your Choices",
    body: "You may contact us to review, update, or request deletion of your personal information, subject to legal requirements. You may also opt out of marketing communications at any time.",
  },
  {
    title: "Changes to This Policy",
    body: "We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date.",
  },
  {
    title: "Contact Us",
    body: "If you have any questions about this Privacy Policy, please contact us at hello@noxusware.com.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <section className="border-b border-line bg-canvas">
          <div className="container-x py-24 md:py-32">
            <span className="section-label">Legal</span>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-7xl">
              Privacy{" "}
              <em className="font-serif font-normal italic text-accent">
                Policy.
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
