import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import LeedzaPage from "@/components/leedza/LeedzaPage";
import { LEEDZA_URL } from "@/lib/leedza";

export const metadata: Metadata = {
  title: "Leedza by NoxusWare: a marketing plan for every product",
  description:
    "Leedza reads your website and writes a 3-month marketing plan for each product or service, with posts, ads and a budget. Start free.",
};

export default function MarketingToolPage() {
  return (
    <>
      <Navbar getStartedHref={LEEDZA_URL} />
      <LeedzaPage />
      <Footer />
    </>
  );
}
