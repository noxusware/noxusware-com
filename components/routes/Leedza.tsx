import Handoff from "@/components/leedza/scenes/Handoff";
import LeedzaPage from "@/components/leedza/LeedzaPage";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";
import { LEEDZA_URL } from "@/lib/leedza";

export default function Leedza() {
  return (
    <>
      <Navbar getStartedHref={LEEDZA_URL} />
      <LeedzaPage />
      <Footer />
      <Handoff />
    </>
  );
}
