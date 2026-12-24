import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Noxusware: marketing, websites and AI in one place",
  description:
    "Noxusware is a company in Pune, India. We build Leedza, our AI marketing planner, and websites for growing businesses. Read why we started and how we work.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
