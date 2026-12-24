import type { Metadata } from "next";
import { founders } from "@/lib/pages/team";
import { PHONE, socialLinks } from "@/lib/social";

export const SITE_URL = "https://noxusware.com";
export const SITE_NAME = "Noxusware";

/** Absolute address of a page, with the trailing slash the static export uses. */
export const siteUrl = (path = "/") => new URL(path, SITE_URL).href;

type PageMeta = {
  title: string;
  description: string;
  /** Keep the page out of search results. */
  noindex?: boolean;
};

/**
 * Title, description, canonical and share data for one page.
 * "./" is resolved by Next to the address of the page being built, so a page
 * that inherits this from its layout still gets its own canonical.
 */
export function pageMetadata({ title, description, noindex }: PageMeta): Metadata {
  const image = { url: "/og.png", width: 1200, height: 630, alt: SITE_NAME };

  return {
    title,
    description,
    alternates: { canonical: "./" },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url: "./",
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}

/** Facts about the company for search engines. Only what the site itself says. */
const COMPANY_ID = siteUrl("/#company");
export const companyRef = { "@id": COMPANY_ID };

export const companyAddress = {
  "@type": "PostalAddress",
  streetAddress: "Shree Maa Coop, Viman Nagar",
  addressLocality: "Pune",
  addressRegion: "Maharashtra",
  postalCode: "411014",
  addressCountry: "IN",
};

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": COMPANY_ID,
      name: SITE_NAME,
      description:
        "Noxusware is a company in Pune, India. It builds websites, manages social media and makes Leedza, an AI tool that writes marketing plans.",
      disambiguatingDescription:
        "Website and marketing company in Pune, India. Spelled Noxusware, with an o; sometimes mistyped as Nexusware.",
      url: siteUrl(),
      logo: siteUrl("/logo.png"),
      image: siteUrl("/og.png"),
      email: "hello@noxusware.com",
      telephone: PHONE,
      sameAs: socialLinks.map(({ href }) => href),
      address: companyAddress,
      areaServed: { "@type": "Country", name: "India" },
      founder: founders.map(({ name, href }) => ({
        "@type": "Person",
        name,
        jobTitle: "Co-founder",
        url: siteUrl("/team/"),
        sameAs: href,
      })),
      brand: { "@type": "Brand", name: "Leedza", url: "https://leedza.com" },
    },
    {
      "@type": "WebSite",
      "@id": siteUrl("/#website"),
      name: SITE_NAME,
      alternateName: "noxusware.com",
      url: siteUrl(),
      publisher: companyRef,
    },
  ],
};

/** The trail to a page, as [name, path] pairs after Home. */
export const breadcrumbs = (...trail: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: ([["Home", "/"], ...trail] as [string, string][]).map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: siteUrl(path),
  })),
});

export const service = (name: string, description: string, path: string) => ({
  "@type": "Service",
  name,
  serviceType: name,
  description,
  url: siteUrl(path),
  provider: companyRef,
  areaServed: [
    { "@type": "City", name: "Pune" },
    { "@type": "Country", name: "India" },
  ],
});

export const faqPage = (items: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});
