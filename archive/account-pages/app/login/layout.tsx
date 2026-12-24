import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Log in | Noxusware",
  description:
    "Log in to your Noxusware account.",
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
