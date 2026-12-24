import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "B2B online services | Noxusware",
  description:
    "Online services for companies that sell to other businesses, from Noxusware in Pune. See how we can help and tell us what you need.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
