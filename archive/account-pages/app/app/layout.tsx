import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Your account | Noxusware",
  description:
    "Your Noxusware account.",
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
