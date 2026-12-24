import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbs, pageMetadata } from "@/lib/site";

const description =
  "Two open jobs at Noxusware in Pune, both on-site: website developer and on-site salesperson. See the pay, what each job involves and how to apply.";

export const metadata = pageMetadata({ title: "Jobs in Pune: website developer and sales | Noxusware", description });

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        items={[
          breadcrumbs(["Career", "/career/"]),
        ]}
      />
      {children}
    </>
  );
}
