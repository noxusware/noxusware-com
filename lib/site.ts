import type { Metadata } from "next";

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

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: siteUrl(),
  logo: siteUrl("/logo.png"),
  email: "hello@noxusware.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Shree Maa Coop, Viman Nagar",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    postalCode: "411014",
    addressCountry: "IN",
  },
};
