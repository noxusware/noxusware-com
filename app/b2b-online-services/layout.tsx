import JsonLd from "@/components/seo/JsonLd";
import { getServiceFaqs } from "@/lib/pages/service-faqs";
import { breadcrumbs, faqPage, pageMetadata, service } from "@/lib/site";

const description =
  "B2B online services from Noxusware in Pune: company websites, product catalogues, business directory profiles and email follow-up that help buyers find you.";

export const metadata = pageMetadata({ title: "B2B websites, catalogues and listings in Pune | Noxusware", description });

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        items={[
          service("B2B online services", description, "/b2b-online-services/"),
          breadcrumbs(["B2B online services", "/b2b-online-services/"]),
          faqPage(getServiceFaqs("en").b2b.map(([q, a]) => ({ q, a }))),
        ]}
      />
      {children}
    </>
  );
}
