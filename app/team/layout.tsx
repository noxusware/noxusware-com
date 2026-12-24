import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbs, pageMetadata } from "@/lib/site";

const description =
  "Meet Aryan Singh and Vipul Patil, the co-founders of Noxusware, a website and AI marketing company in Pune, India.";

export const metadata = pageMetadata({ title: "Noxusware team: co-founders Aryan Singh and Vipul Patil", description });

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        items={[
          breadcrumbs(["Team", "/team/"]),
        ]}
      />
      {children}
    </>
  );
}
