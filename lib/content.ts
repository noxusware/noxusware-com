export type NavLink = {
  label: string;
  href: string;
};

export type Point = {
  index: string;
  title: string;
  body: string;
};

export type PlanRow = {
  label: string;
  value: string;
  bar?: { core: number; social: number; testing: number };
};

export type BentoCell = {
  index: string;
  title: string;
  body: string;
  size: "lg" | "md" | "sm";
  dark?: boolean;
};

export type WorkflowStep = {
  index: string;
  title: string;
  body: string;
  cta: { label: string; href: string };
  visual: { label: string; value: string; dark?: boolean };
};

export type Module = {
  title: string;
  body: string;
};

export type Channel = {
  index: string;
  title: string;
  body: string;
};

export type Quote = {
  text: string;
  initials: string;
  name: string;
  role: string;
};

export type Faq = {
  q: string;
  a: string;
};

export const content = {
  announcement: {
    pill: "New",
    text: "Strategy engine v2 now recommends budgets and KPIs.",
    cta: "See what changed",
    href: "#technology",
  },
  nav: {
    links: [
      { label: "Workflow", href: "/marketing-tool#workflow" },
      { label: "Technology", href: "/marketing-tool#technology" },
      { label: "Customers", href: "/marketing-tool#customers" },
      { label: "FAQ", href: "/marketing-tool#faq" },
    ] as NavLink[],
    companyLinks: [
      { label: "Blog", href: "/blog" },
      { label: "Career", href: "/career" },
    ] as NavLink[],
    product: {
      label: "Product",
      groups: [
        {
          topic: "AI Automation",
          items: [{ label: "Marketing tool", href: "/marketing-tool" }],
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
  hero: {
    tag: "Strategy engine v2 — budgets & KPIs, automated",
    headline: "Marketing strategy and execution,",
    headlineAccent: "powered by AI.",
    sub: "NoxusWare researches your business, builds the strategy, recommends budgets and KPIs, then helps you execute — all in one platform.",
    proof: "Built for startups, D2C brands and agency teams",
    dashboard: {
      brand: "NoxusWare",
      nav: ["Dashboard", "Strategy", "Campaigns", "Analytics", "Settings"],
      active: "Dashboard",
      title: "Marketing Strategy",
      company: "Acme Products — D2C",
      cards: [
        { label: "Objectives", value: "Awareness → Conversion" },
        { label: "Budget", value: "Core 70%" },
        { label: "KPIs", value: "CTR • CVR • ROAS" },
      ],
      legend: { label: "Recommended channels", value: "Search • Meta • Video" },
    },
  },
  segments: [
    "Startups",
    "Small & Medium Businesses",
    "E-commerce & D2C",
    "Agencies",
    "Marketplaces",
    "Growing Brands",
    "B2B SaaS",
  ],
  about: {
    label: "S.01 / About",
    tag: "About us",
    statement:
      "An AI marketing platform for businesses that want growth without the guesswork — it researches the business, builds the strategy, and stays through execution.",
    points: [
      {
        index: "01",
        title: "Research first",
        body: "Products, audience, market and competitors — the factual base every recommendation is built on.",
      },
      {
        index: "02",
        title: "Strategy you can read",
        body: "Positioning, channels, budget split and KPIs, structured so you can review, question and adjust them.",
      },
      {
        index: "03",
        title: "Execution included",
        body: "Campaign plans stay connected to the results they produce, so the plan keeps improving.",
      },
    ] as Point[],
    plan: {
      label: "Strategy overview",
      company: "Acme Products — D2C Brand",
      status: "Active",
      rows: [
        { label: "Positioning", value: "Everyday essentials, made simple" },
        { label: "Channels", value: "Search • Meta • Video" },
        {
          label: "Budget allocation",
          value: "",
          bar: { core: 70, social: 20, testing: 10 },
        },
        { label: "Key KPIs", value: "CTR • CVR • ROAS" },
      ] as PlanRow[],
    },
  },
  platform: {
    label: "S.02 / Platform",
    tag: "Our platform",
    title: "One AI-powered system for your marketing workflow.",
    lead: "Leveraging your business context and market research, NoxusWare helps you move from raw opportunity to an actionable, reviewable plan.",
    cells: [
      {
        index: "01",
        title: "Business Intelligence",
        body: "Analyse products, audience, market and competitors to build a factual picture of the business before any strategy is set.",
        size: "lg",
        dark: true,
      },
      {
        index: "02",
        title: "AI Marketing Strategy",
        body: "Turn business context into positioning, channel choices and a sequenced campaign plan.",
        size: "sm",
      },
      {
        index: "03",
        title: "Budget Recommendations",
        body: "Allocate spend across core, social and testing channels with a recommended split for each stage of the plan.",
        size: "md",
      },
      {
        index: "04",
        title: "KPI Planning",
        body: "Define the metrics that matter — CTR, CVR, ROAS and more — before any campaign launches.",
        size: "md",
      },
      {
        index: "05",
        title: "Campaign Execution",
        body: "Move from plan to live campaigns with a structured, repeatable workflow.",
        size: "sm",
      },
      {
        index: "06",
        title: "Continuous Optimization",
        body: "Track performance across channels and keep improving the plan based on what the data shows, not on what felt right at kickoff.",
        size: "lg",
      },
    ] as BentoCell[],
    cta: "See the full product",
    ctaHref: "#technology",
  },
  workflow: {
    label: "S.03 / Workflow",
    tag: "How it works",
    title: "From your business to an actionable strategy, in four steps.",
    steps: [
      {
        index: "01",
        title: "Tell us about your business",
        body: "Enter your website and basic business information. That is the only input needed to start — no lengthy onboarding, no data migration.",
        cta: { label: "Get started", href: "#contact" },
        visual: { label: "Input", value: "Website + business context", dark: true },
      },
      {
        index: "02",
        title: "AI researches your business",
        body: "NoxusWare analyses products, audience, market and competitors to build the factual picture everything else is based on.",
        cta: { label: "See the research layer", href: "#technology" },
        visual: { label: "Research", value: "Products • audience • market" },
      },
      {
        index: "03",
        title: "Generate your strategy",
        body: "Get the strategy, channels, budget recommendations and KPIs — structured so you can review, adjust and share them.",
        cta: { label: "See the channels", href: "#channels" },
        visual: { label: "Strategy", value: "Channels • budget • KPIs" },
      },
      {
        index: "04",
        title: "Execute and improve",
        body: "Launch campaigns, track performance and optimize. The plan stays connected to the results it produces.",
        cta: { label: "See the results", href: "#customers" },
        visual: { label: "Execution", value: "Launch • track • optimize", dark: true },
      },
    ] as WorkflowStep[],
  },
  technology: {
    label: "S.04 / Technology",
    tag: "Technology",
    title: "Six modules working as one workflow.",
    lead: "Each module handles a stage of the journey, so strategy and execution stay connected from day one.",
    modules: [
      {
        title: "Business Intelligence",
        body: "Analyse products, audience, market and competitors to build a factual picture of the business before any strategy is set.",
      },
      {
        title: "AI Marketing Strategy",
        body: "Turn business context into positioning, channel choices and a sequenced campaign plan you can review and adjust.",
      },
      {
        title: "Budget Recommendations",
        body: "Allocate spend across core, social and testing channels with a recommended split for each stage of the plan.",
      },
      {
        title: "KPI Planning",
        body: "Define the metrics that matter — CTR, CVR, ROAS and more — before any campaign goes live.",
      },
      {
        title: "Campaign Execution",
        body: "Move from plan to live campaigns with a structured, repeatable workflow your team can follow.",
      },
      {
        title: "Continuous Optimization",
        body: "Track performance across channels and keep improving the plan based on what the data shows.",
      },
    ] as Module[],
    cta: "See full product",
    ctaHref: "#contact",
  },
  channels: {
    label: "S.05 / Channels",
    tag: "Channels",
    title: "Channels we plan, budget and optimize.",
    lead: "Every recommendation is tied to a channel, a budget share and a measurable outcome.",
    items: [
      {
        index: "01",
        title: "Search",
        body: "Core demand capture, planned around intent and mapped to a majority share of the recommended budget.",
      },
      {
        index: "02",
        title: "Social",
        body: "Meta and LinkedIn for audience building, retargeting and creative testing at volume.",
      },
      {
        index: "03",
        title: "Video",
        body: "Awareness and consideration formats, sequenced against the campaign plan.",
      },
      {
        index: "04",
        title: "Email",
        body: "Retention and lifecycle messaging tied back to the same KPIs as paid channels.",
      },
      {
        index: "05",
        title: "Display",
        body: "Smaller, controlled budgets reserved for testing new formats and audiences.",
      },
    ] as Channel[],
  },
  customers: {
    label: "S.06 / Customers",
    tag: "Customers",
    title: "Teams stop guessing and start shipping campaigns.",
    quotes: [
      {
        text: "We went from a blank page to a full channel plan and budget in one sitting. The guesswork is gone.",
        initials: "D2",
        name: "Demo testimonial",
        role: "D2C brand",
      },
      {
        text: "The KPIs are defined before we spend anything, so we finally know what good looks like.",
        initials: "AG",
        name: "Demo testimonial",
        role: "Agency team",
      },
      {
        text: "It reads our business like someone who already works here, then hands us the plan.",
        initials: "ST",
        name: "Demo testimonial",
        role: "Startup founder",
      },
    ] as Quote[],
  },
  integrations: {
    label: "S.07 / Integrations",
    tag: "Integrations",
    title: "Connects with the tools you already use.",
    lead: "NoxusWare is designed to sit inside your existing marketing stack, not replace it.",
    items: [
      "Google Ads",
      "Meta",
      "LinkedIn",
      "Shopify",
      "HubSpot",
      "Mailchimp",
      "Google Analytics",
      "Klaviyo",
      "Semrush",
      "Notion",
    ],
  },
  faq: {
    label: "FAQ",
    title: "Questions, answered.",
    items: [
      {
        q: "What is NoxusWare?",
        a: "NoxusWare is an AI-powered marketing strategy and automation platform designed to help businesses research, plan and execute marketing from a single place.",
      },
      {
        q: "How does NoxusWare use AI?",
        a: "AI analyses business context and turns it into structured marketing recommendations and workflows — positioning, channels, budget and KPIs — rather than one-off text output.",
      },
      {
        q: "What information does NoxusWare need?",
        a: "The platform is designed to start with basic business information such as a website and business context. Nothing further is required to generate a first strategy.",
      },
      {
        q: "Does NoxusWare work for different industries?",
        a: "NoxusWare is designed for businesses across industries, with strategies adapted to each business context rather than a fixed template.",
      },
      {
        q: "Can I use my own budget and KPIs?",
        a: "Yes. The product can be designed around business-specific budgets, goals and measurement requirements, and recommendations are adjustable.",
      },
    ] as Faq[],
  },
  contact: {
    label: "S.08 / Next",
    title: "Ready to make marketing simpler?",
    cta: "Get Started",
    email: "hello@noxusware.com",
  },
  footer: {
    tagline: "AI-powered strategy and marketing automation for modern businesses.",
    columns: [
      {
        title: "Platform",
        links: [
          { label: "Features", href: "/marketing-tool#platform" },
          { label: "Technology", href: "/marketing-tool#technology" },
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
          { label: "About", href: "#about" },
          { label: "Integrations", href: "/marketing-tool#integrations" },
          { label: "FAQ", href: "/marketing-tool#faq" },
        ],
      },
    ],
  },
};
