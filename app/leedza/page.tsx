import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import LeedzaPage from "@/components/leedza/LeedzaPage";
import Handoff from "@/components/leedza/scenes/Handoff";
import JsonLd from "@/components/seo/JsonLd";
import { LEEDZA_URL, leedzaEn, leedzaPlans } from "@/lib/leedza";
import { breadcrumbs, companyRef, faqPage, pageMetadata } from "@/lib/site";

const description =
  "Leedza is an AI marketing plan generator by Noxusware. It reads your website and writes a 3-month plan for each product, with posts, ads and a budget. Start free.";

export const metadata = pageMetadata({ title: "Leedza: AI marketing plan generator | Noxusware", description });

const leedza = {
  "@type": "SoftwareApplication",
  name: "Leedza",
  description,
  url: LEEDZA_URL,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  publisher: companyRef,
  offers: leedzaPlans.map(({ name, price }) => ({
    "@type": "Offer",
    name,
    price: price.slice(1),
    priceCurrency: "USD",
  })),
};

export default function MarketingToolPage() {
  return (
    <>
      <JsonLd items={[leedza, breadcrumbs(["Leedza", "/leedza/"]), faqPage(leedzaEn.faq.items)]} />
      <Navbar getStartedHref={LEEDZA_URL} />
      <LeedzaPage />
      <Footer />
      <Handoff />
    </>
  );
}
