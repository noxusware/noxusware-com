import type { Metadata } from "next";
import Document from "@/components/Document";
import NotFound from "@/components/routes/NotFound";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `Page not found | ${SITE_NAME}`,
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <Document lang="en" missing>
      <NotFound />
    </Document>
  );
}
