import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbs, pageMetadata } from "@/lib/site";

const description =
  "Noxusware is a company in Pune, India. We build Leedza, our AI marketing planner, and websites for growing businesses. Read why we started and how we work.";

export const metadata = pageMetadata({ title: "About Noxusware, a web and AI marketing company in Pune", description });

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        items={[
          breadcrumbs(["About", "/about/"]),
        ]}
      />
      {children}
    </>
  );
}
