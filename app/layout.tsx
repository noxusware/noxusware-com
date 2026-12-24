import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import RulerProgress from "@/components/scroll/RulerProgress";
import SmoothScroll from "@/components/scroll/SmoothScroll";
import Cursor from "@/components/ui/Cursor";
import Ripple from "@/components/ui/Ripple";
import Sound from "@/components/ui/Sound";
import ScrollToTop from "@/components/ui/ScrollToTop";
import WhatsApp from "@/components/ui/WhatsApp";
import LoadingScreen from "@/components/ui/LoadingScreen";
import LanguageProvider from "@/components/LanguageProvider";
import { SITE_NAME, SITE_URL, siteJsonLd, pageMetadata } from "@/lib/site";

const inter = Inter_Tight({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  ...pageMetadata({
    title: "Noxusware | Website development and AI marketing in Pune",
    description:
      "Noxusware is a company in Pune that builds websites, manages social media and makes Leedza, the AI tool that writes a 3-month marketing plan for each product.",
  }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('noxusware_theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-screen bg-canvas text-ink font-sans">
        <LanguageProvider>
          <LoadingScreen />
          <SmoothScroll />
          <RulerProgress />
          <Cursor />
          <Ripple />
          <ScrollToTop />
          <WhatsApp />
          <Sound />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
