import AnnouncementBar from "@/components/sections/AnnouncementBar";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Logos from "@/components/sections/Logos";
import About from "@/components/sections/About";
import Platform from "@/components/sections/Platform";
import Workflow from "@/components/sections/Workflow";
import Technology from "@/components/sections/Technology";
import Channels from "@/components/sections/Channels";
import Customers from "@/components/sections/Customers";
import Integrations from "@/components/sections/Integrations";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Cursor from "@/components/ui/Cursor";
import Ripple from "@/components/ui/Ripple";
import ScrollToTop from "@/components/ui/ScrollToTop";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Cursor />
      <Ripple />
      <ScrollToTop />
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <Logos />
        <About />
        <Platform />
        <Workflow />
        <Technology />
        <Channels />
        <Customers />
        <Integrations />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
