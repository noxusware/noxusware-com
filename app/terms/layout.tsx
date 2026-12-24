import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms and conditions | Noxusware",
  description:
    "The terms that apply when you use the Noxusware website and services, including use of our services, intellectual property and liability.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
