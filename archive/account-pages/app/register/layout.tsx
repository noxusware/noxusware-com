import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Create an account | Noxusware",
  description:
    "Create your Noxusware account.",
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
