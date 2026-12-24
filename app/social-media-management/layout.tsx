import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbs, pageMetadata, service } from "@/lib/site";

const description =
  "Social media management from Noxusware in Pune: we plan the month, make and schedule your posts, and help with replies. You decide how much to hand over.";

export const metadata = pageMetadata({ title: "Social media management in Pune | Noxusware", description });

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        items={[
          service("Social media management", description, "/social-media-management/"),
          breadcrumbs(["Social media management", "/social-media-management/"]),
        ]}
      />
      {children}
    </>
  );
}
