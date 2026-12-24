import Document from "@/components/Document";
import { otherLangs, toLang } from "@/lib/locale";
import { baseMetadata } from "@/lib/seo";

export const metadata = baseMetadata;
export const dynamicParams = false;

export function generateStaticParams() {
  return otherLangs.map((lang) => ({ lang }));
}

export default async function LanguageLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <Document lang={toLang(lang)}>{children}</Document>;
}
