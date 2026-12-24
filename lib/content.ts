export type NavLink = {
  label: string;
  href: string;
};

export const content = {
  nav: {
    links: [
      { label: "What you get", href: "/leedza#platform" },
      { label: "How it works", href: "/leedza#workflow" },
      { label: "Channels", href: "/leedza#channels" },
      { label: "Pricing", href: "/leedza#pricing" },
      { label: "Questions", href: "/leedza#faq" },
    ] as NavLink[],
    companyLinks: [
      { label: "About", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Blog", href: "/blog" },
      { label: "Career", href: "/career" },
    ] as NavLink[],
    product: {
      label: "Product",
      groups: [
        {
          topic: "AI Automation",
          items: [
            { label: "Leedza", href: "/leedza" },
          ],
        },
        {
          topic: "Services",
          items: [
            { label: "Website Development", href: "/website-development" },
            { label: "Online Shops", href: "/ecommerce-website-development" },
            { label: "Website Redesign", href: "/website-redesign" },
            { label: "Social Media Management", href: "/social-media-management" },
            { label: "B2B Online Services", href: "/b2b-online-services" },
          ],
        },
      ],
    },
  },
  footer: {
    tagline: "Websites, social media management and Leedza, our AI marketing planner.",
  },
};
