import { Inter_Tight } from "next/font/google";
import "@/app/globals.css";
import LanguageProvider from "@/components/LanguageProvider";
import LanguageHint from "@/components/nav/LanguageHint";
import RulerProgress from "@/components/scroll/RulerProgress";
import SmoothScroll from "@/components/scroll/SmoothScroll";
import Consent from "@/components/ui/Consent";
import Cursor from "@/components/ui/Cursor";
import LoadingScreen from "@/components/ui/LoadingScreen";
import Ripple from "@/components/ui/Ripple";
import ScrollToTop from "@/components/ui/ScrollToTop";
import Sound from "@/components/ui/Sound";
import WhatsApp from "@/components/ui/WhatsApp";
import { GA_ID } from "@/lib/analytics";
import { getContent } from "@/lib/content-i18n";
import { languages, ui, type Lang } from "@/lib/i18n";
import { siteJsonLd } from "@/lib/site";
import { pickTexts } from "@/lib/texts";

const inter = Inter_Tight({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

/** The whole HTML page around the content. English and the other languages each have a root layout that uses it. */
export default function Document({
  lang,
  missing,
  children,
}: {
  lang: Lang;
  missing?: boolean;
  children: React.ReactNode;
}) {
  const texts = {
    ...pickTexts(lang, GA_ID ? ["shell", "consent"] : ["shell"]),
    content: getContent(lang),
    ui: ui[lang],
  };
  return (
    <html
      lang={lang}
      dir={languages.find((l) => l.code === lang)?.dir}
      className={`${inter.variable} antialiased`}
      suppressHydrationWarning
    >
      {/* eslint-disable-next-line @next/next/no-head-element -- this is the root layout's own head */}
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
        <LanguageProvider lang={lang} texts={texts} missing={missing}>
          <LoadingScreen />
          <SmoothScroll />
          <RulerProgress />
          <Cursor />
          <Ripple />
          <ScrollToTop />
          <WhatsApp />
          <LanguageHint />
          <Sound />
          {GA_ID ? <Consent /> : null}
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
