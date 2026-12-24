import Document from "@/components/Document";
import { baseMetadata } from "@/lib/seo";

export const metadata = baseMetadata;

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <Document lang="en">{children}</Document>;
}
