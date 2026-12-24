import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Blog: marketing plans, budgets and websites | Noxusware",
  description:
    "Practical guides from Noxusware on writing a marketing plan, splitting a small budget and launching a website.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
