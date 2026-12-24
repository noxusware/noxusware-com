import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy policy | Noxusware",
  description:
    "How Noxusware collects, uses and protects your information when you use our website and services, and how to contact us about it.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
