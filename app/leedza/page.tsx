import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import LeedzaPage from "@/components/leedza/LeedzaPage";
import Handoff from "@/components/leedza/scenes/Handoff";
import { LEEDZA_URL } from "@/lib/leedza";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Leedza by Noxusware: a marketing plan for every product",
  description:
    "Leedza reads your website and writes a 3-month marketing plan for each product or service, with posts, ads and a budget. Start free.",
});

export default function MarketingToolPage() {
  return (
    <>
      <Navbar getStartedHref={LEEDZA_URL} />
      <LeedzaPage />
      <Footer />
      <Handoff />
    </>
  );
}
