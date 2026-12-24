import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Website development for growing businesses | Noxusware",
  description:
    "Noxusware designs and builds fast, modern websites for startups and growing businesses, made to turn visitors into inquiries and customers.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
