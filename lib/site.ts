import { founders } from "@/lib/pages/team";
import { PHONE, socialLinks } from "@/lib/social";

export const SITE_URL = "https://noxusware.com";
export const SITE_NAME = "Noxusware";

/** Absolute address of a page, with the trailing slash the static export uses. */
export const siteUrl = (path = "/") => new URL(path, SITE_URL).href;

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
