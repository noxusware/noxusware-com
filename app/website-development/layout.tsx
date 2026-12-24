import JsonLd from "@/components/seo/JsonLd";
import { getWebsiteDevelopmentText } from "@/lib/pages/website-development";
import { breadcrumbs, faqPage, pageMetadata, service } from "@/lib/site";

const description =
  "Noxusware is a website development company in Pune. We design and build fast websites and online shops for startups and growing businesses. Tell us what you need.";

export const metadata = pageMetadata({ title: "Website development company in Pune | Noxusware", description });

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        items={[
          service("Website development", description, "/website-development/"),
          breadcrumbs(["Website development", "/website-development/"]),
          faqPage(getWebsiteDevelopmentText("en").faqs.map(([q, a]) => ({ q, a }))),
        ]}
      />
      {children}
    </>
  );
}
