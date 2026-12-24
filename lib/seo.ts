import type { Metadata } from "next";
import { posts } from "@/lib/blog";
import type { BlogPost } from "@/lib/blog/types";
import { languages, type Lang } from "@/lib/i18n";
import { LEEDZA_URL, leedzaPlans } from "@/lib/leedza";
import { getLeedzaCopy } from "@/lib/leedza-i18n";
import { LISTED, localePath } from "@/lib/locale";
import { pageMeta, paths, type PageKey } from "@/lib/page-meta";
import { getShopText } from "@/lib/pages/online-shop";
import { getRedesignText } from "@/lib/pages/redesign";
import { getServiceFaqs } from "@/lib/pages/service-faqs";
import { getWebsiteDevelopmentText } from "@/lib/pages/website-development";
import { SITE_NAME, SITE_URL, companyRef, siteUrl } from "@/lib/site";

/** Titles, descriptions and facts for search engines, for every page in every language. Used on the server only. */

export const baseMetadata: Metadata = { metadataBase: new URL(SITE_URL), applicationName: SITE_NAME };

/** The same page in every language search engines may show. */
export const versions = (path: string) => ({
  ...Object.fromEntries(LISTED.map((lang) => [lang, siteUrl(localePath(path, lang))])),
  "x-default": siteUrl(path),
});

const locales: Record<Lang, string> = {
  en: "en_IN",
  hi: "hi_IN",
  mr: "mr_IN",
  gu: "gu_IN",
  zh: "zh_CN",
  ja: "ja_JP",
  ar: "ar_AR",
  es: "es_ES",
  fr: "fr_FR",
};

function metadataFor(lang: Lang, path: string, title: string, description: string, post?: BlogPost): Metadata {
  const listed = LISTED.includes(lang);
  const url = siteUrl(localePath(path, lang));
  const image = post
    ? { url: post.cover, alt: post.text[lang].coverAlt }
    : { url: "/og.png", width: 1200, height: 630, alt: SITE_NAME };
  const shared = { siteName: SITE_NAME, locale: locales[lang], url, title, description, images: [image] };
  return {
    title: post ? `${title} | ${SITE_NAME}` : title,
    description,
    alternates: { canonical: url, ...(listed && { languages: versions(path) }) },
    openGraph: post ? { type: "article", publishedTime: post.date, ...shared } : { type: "website", ...shared },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    ...(!listed && { robots: { index: false, follow: true } }),
  };
}

export function metadataOfPage(key: PageKey, lang: Lang) {
  const [, title, description] = pageMeta[lang][key];
  return metadataFor(lang, paths[key], title, description);
}

export const postPath = (post: BlogPost) => `/blog/${post.slug}/`;

export const metadataOfPost = (post: BlogPost, lang: Lang) =>
  metadataFor(lang, postPath(post), post.text[lang].title, post.text[lang].summary, post);

/** The trail to a page, as [name, English address] pairs after Home. */
const breadcrumbs = (lang: Lang, ...trail: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [[pageMeta[lang].home[0], "/"] as [string, string], ...trail].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: siteUrl(localePath(path, lang)),
  })),
});

const faqPage = (items: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

const pairs = (items: [question: string, answer: string][]) => items.map(([q, a]) => ({ q, a }));

/** Facts for search engines, not shown on the page. They must match what the page says. */
export function factsOfPage(key: PageKey, lang: Lang): object[] {
  const [name, , description] = pageMeta[lang][key];
  if (key === "home") return [];
  const trail = breadcrumbs(lang, [name, paths[key]]);
  const service = {
    "@type": "Service",
    name,
    serviceType: name,
    description,
    url: siteUrl(localePath(paths[key], lang)),
    provider: companyRef,
    areaServed: [
      { "@type": "City", name: "Pune" },
      { "@type": "Country", name: "India" },
    ],
  };
  switch (key) {
    case "leedza":
      return [
        {
          "@type": "SoftwareApplication",
          name: "Leedza",
          description,
          url: LEEDZA_URL,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          publisher: companyRef,
          offers: leedzaPlans.map((plan) => ({
            "@type": "Offer",
            name: plan.name,
            price: plan.price.slice(1),
            priceCurrency: "USD",
          })),
        },
        trail,
        faqPage(getLeedzaCopy(lang).faq.items),
      ];
    case "website":
      return [service, trail, faqPage(pairs(getWebsiteDevelopmentText(lang).faqs))];
    case "shop":
      return [service, trail, faqPage(pairs(getShopText(lang).faqs))];
    case "redesign":
      return [service, trail, faqPage(pairs(getRedesignText(lang).faqs))];
    case "social":
      return [service, trail, faqPage(pairs(getServiceFaqs(lang).social))];
    case "b2b":
      return [service, trail, faqPage(pairs(getServiceFaqs(lang).b2b))];
    default:
      return [trail];
  }
}

export function factsOfPost(post: BlogPost, lang: Lang): object[] {
  const { title, summary } = post.text[lang];
  const url = siteUrl(localePath(postPath(post), lang));
  return [
    {
      "@type": "BlogPosting",
      headline: title,
      description: summary,
      inLanguage: lang,
      image: siteUrl(post.cover),
      datePublished: post.date,
      url,
      mainEntityOfPage: url,
      author: companyRef,
      publisher: companyRef,
    },
    breadcrumbs(lang, [pageMeta[lang].blog[0], "/blog/"], [title, postPath(post)]),
  ];
}

/** Every address search engines should know, each with its other languages. */
export const sitemapEntries = () =>
  languages
    .map((l) => l.code)
    .filter((lang) => LISTED.includes(lang))
    .flatMap((lang) => [
      ...Object.values(paths).map((path) => ({
        url: siteUrl(localePath(path, lang)),
        alternates: { languages: versions(path) },
      })),
      ...posts.map((post) => ({
        url: siteUrl(localePath(postPath(post), lang)),
        lastModified: post.date,
        alternates: { languages: versions(postPath(post)) },
      })),
    ]);
