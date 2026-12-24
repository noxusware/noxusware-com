import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "The team behind Noxusware",
  description: "Meet the co-founders of Noxusware: Aryan Singh and Vipul Patil.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
