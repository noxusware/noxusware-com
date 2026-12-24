import { getContent } from "@/lib/content-i18n";
import { ui, type Lang } from "@/lib/i18n";
import { getLeedzaCopy } from "@/lib/leedza-i18n";
import { getLeedzaStory } from "@/lib/leedza-story";
import { getLegal } from "@/lib/legal-i18n";
import type { PageKey } from "@/lib/page-meta";
import { getWords } from "@/lib/pages-i18n";
import { getAboutText } from "@/lib/pages/about";
import { getBlogText } from "@/lib/pages/blog";
import { getCareerText } from "@/lib/pages/career";
import { getConsentText } from "@/lib/pages/consent";
import { getInquiryText } from "@/lib/pages/inquiry";
import { getShopText } from "@/lib/pages/online-shop";
import { getRedesignText } from "@/lib/pages/redesign";
import { getServiceFaqs } from "@/lib/pages/service-faqs";
import { getB2bText, getServicesCommonText, getSocialText } from "@/lib/pages/services";
import { getShellText } from "@/lib/pages/shell";
import { getWebsiteDevelopmentText } from "@/lib/pages/website-development";

/**
 * All text, by name. Use this file on the server only: it holds every language. A page hands its own
 * texts, in its own language, to `TextProvider`, and components read them with `useText`.
 */
const sources = {
  content: getContent,
  ui: (lang: Lang) => ui[lang],
  shell: getShellText,
  consent: getConsentText,
  words: getWords,
  leedza: getLeedzaCopy,
  story: getLeedzaStory,
  about: getAboutText,
  blog: getBlogText,
  career: getCareerText,
  inquiry: getInquiryText,
  legal: getLegal,
  services: getServicesCommonText,
  serviceFaqs: getServiceFaqs,
  social: getSocialText,
  b2b: getB2bText,
  website: getWebsiteDevelopmentText,
  shop: getShopText,
  redesign: getRedesignText,
};

export type TextName = keyof typeof sources;
export type Texts = { [K in TextName]: ReturnType<(typeof sources)[K]> };

export const pickTexts = (lang: Lang, names: TextName[]) =>
  Object.fromEntries(names.map((name) => [name, sources[name](lang)])) as Partial<Texts>;

/** What each page needs besides the menu and the footer. */
export const pageTexts: Record<PageKey, TextName[]> = {
  home: ["words", "leedza", "story"],
  leedza: ["leedza", "story"],
  website: ["words", "website"],
  shop: ["shop"],
  redesign: ["redesign"],
  social: ["services", "serviceFaqs", "social"],
  b2b: ["services", "serviceFaqs", "b2b"],
  about: ["words", "story", "about"],
  team: ["words"],
  career: ["career"],
  inquiry: ["words", "inquiry"],
  blog: ["blog"],
  privacy: ["words", "legal"],
  terms: ["words", "legal"],
};
