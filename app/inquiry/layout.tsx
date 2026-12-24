import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbs, pageMetadata } from "@/lib/site";

const description =
  "Send Noxusware an inquiry about a website, social media or marketing, email hello@noxusware.com, or find our address in Viman Nagar, Pune.";

export const metadata = pageMetadata({ title: "Contact Noxusware in Viman Nagar, Pune", description });

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        items={[
          breadcrumbs(["Contact", "/inquiry/"]),
        ]}
      />
      {children}
    </>
  );
}
