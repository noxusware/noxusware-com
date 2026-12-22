export type NavLink = {
  label: string;
  href: string;
};

export const content = {
  nav: {
    links: [
      { label: "How it works", href: "/marketing-tool#workflow" },
      { label: "What you get", href: "/marketing-tool#platform" },
      { label: "Channels", href: "/marketing-tool#channels" },
      { label: "Pricing", href: "/marketing-tool#pricing" },
      { label: "Questions", href: "/marketing-tool#faq" },
    ] as NavLink[],
    companyLinks: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Career", href: "/career" },
    ] as NavLink[],
    product: {
      label: "Product",
      groups: [
        {
          topic: "AI Automation",
          items: [
            { label: "Leedza", href: "/marketing-tool" },
            { label: "Restaurant Automation", href: "#" },
          ],
        },
        {
          topic: "Online Footprint",
          items: [
            { label: "Website Development", href: "/website-development" },
            { label: "Social Media Management", href: "#" },
            { label: "B2B Online Services", href: "#" },
          ],
        },
      ],
    },
  },
  footer: {
    tagline: "AI-powered strategy and marketing automation for modern businesses.",
    columns: [
      {
        title: "Leedza",
        links: [
          { label: "Features", href: "/marketing-tool#platform" },
          { label: "Channels", href: "/marketing-tool#channels" },
          { label: "Workflow", href: "/marketing-tool#workflow" },
        ],
      },
      {
        title: "Solutions",
        links: [
          { label: "Startups", href: "/marketing-tool#customers" },
          { label: "E-commerce & D2C", href: "/marketing-tool#customers" },
          { label: "Agencies", href: "/marketing-tool#customers" },
          { label: "Growing Brands", href: "/marketing-tool#customers" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "Contact", href: "/inquiry" },
          { label: "About", href: "/about" },
          { label: "Terms & Conditions", href: "/terms" },
          { label: "Privacy Policy", href: "/privacy" },
        ],
      },
    ],
  },
};
