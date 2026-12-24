import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Social media management | Noxusware",
  description:
    "Social media management for businesses from Noxusware in Pune. See how we can help with your accounts and tell us what you need.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
