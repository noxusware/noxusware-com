/**
 * The Leedza page (/marketing-tool): English copy, plans and the sample plan its pictures show.
 * Everything here must match leedza.com. Translations live in `leedza-i18n.ts`.
 */
export const LEEDZA_URL = "https://leedza.com";
export const LEEDZA_EMAIL = "hello@leedza.com";

type Item = { title: string; body: string };

export type LeedzaCopy = {
  byline: string;
  hero: { title: string; sub: string; secondary: string; note: string };
  how: { title: string; steps: Item[] };
  get: { title: string; items: Item[] };
  where: { title: string; items: Item[] };
  who: { title: string; items: Item[] };
  pricing: {
    title: string;
    lead: string;
    perMonth: string;
    /** What each entry of `leedzaPlans` includes, in the same order. */
    plans: string[][];
    note: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  end: { title: string; body: string; questions: string };
};

/** Monthly prices in US dollars, copied from leedza.com/#pricing on 23 December 2026. */
export const leedzaPlans = [
  { name: "Free", price: "$0" },
  { name: "Basic", price: "$10" },
  { name: "Pro", price: "$29" },
  { name: "Advanced", price: "$59" },
  { name: "Agency", price: "$99" },
];

export const leedzaEn: LeedzaCopy = {
  byline: "Leedza, made by NoxusWare",
  hero: {
    title: "A marketing plan for every product you sell.",
    sub: "Leedza reads your website, finds what you sell, and writes a 3\u2011month plan for each product or service. You see what to post, which ads to run and how to split your budget.",
    secondary: "See how it works",
    note: "Free plan. No card needed.",
  },
  how: {
    title: "How Leedza works",
    steps: [
      {
        title: "It starts with what’s on your website.",
        body: "Leedza lists your products and services, and groups sizes and colours together. You correct what’s wrong and add what’s missing, such as who buys it.",
      },
      {
        title: "Then you know what to do each week.",
        body: "Every post and ad has a day, a topic and a short brief. Want something different? Ask for it in your own words, look at the change, and keep it only if you like it.",
      },
      {
        title: "Nothing is used until you approve it.",
        body: "Leedza writes the captions and makes the images for your next two weeks. Approve each one, or have it made again.",
      },
    ],
  },
  get: {
    title: "What you get for each product",
    items: [
      { title: "Posts with dates", body: "Three months of posts, each with its day, topic and brief." },
      { title: "Ads", body: "Which Google and Meta ads to run, who they are for and what they say." },
      { title: "A budget for each month", body: "Your own budget, split across the three months and the places you advertise." },
      { title: "Targets", body: "Worked out from your budget, price and margin, so you know what a good month looks like." },
      { title: "Images and videos", body: "Made for your posts and ads. They use credits, and the button shows the cost first." },
      { title: "A plan you can share", body: "Send a link for approval, download a PDF or add the plan to your calendar." },
    ],
  },
  where: {
    title: "What it works with",
    items: [
      { title: "Your website", body: "Shopify and WooCommerce stores, and other business websites." },
      { title: "Social posts", body: "Instagram, Facebook, LinkedIn, TikTok and YouTube. The posts are in your plan today. Posting them from Leedza is coming soon." },
      { title: "Paid ads", body: "Google and Meta. The ads are in your plan today. Running them from Leedza is coming soon." },
      { title: "AI assistants", body: "Connect Claude or ChatGPT and ask about your plans. An assistant can draft an ad campaign for you, but it can’t post or spend money." },
    ],
  },
  who: {
    title: "Who it’s for",
    items: [
      { title: "Online shops", body: "Each product gets its own plan, so a full catalogue doesn’t have to share one generic campaign." },
      { title: "Service businesses", body: "Clinics, studios, coaches and local services get posts and images based on their own website." },
      { title: "Agencies and freelancers", body: "Keep client brands in one account, and send each client a plan to approve." },
    ],
  },
  pricing: {
    title: "Pricing",
    lead: "Start free. Pay when you want the full plan.",
    perMonth: "a month",
    plans: [
      [
        "1 marketing plan a month for one brand",
        "You see two weeks of posts and one ad",
      ],
      [
        "5 marketing plans a month",
        "All 3 months of each plan, with every post and 3 ads a month",
      ],
      [
        "15 marketing plans a month",
        "Every post and every ad",
      ],
      [
        "30 marketing plans a month, for large catalogues",
        "Every post and every ad",
      ],
      [
        "60 marketing plans a month, with client brands and team access",
      ],
    ],
    note: "Prices in US dollars. Tax may be added at checkout. Cancel any time.",
  },
  faq: {
    title: "Questions",
    items: [
      { q: "Isn’t this just ChatGPT?", a: "Leedza starts from your website and your products. It keeps the plan together with its dates and budget, shows where outside figures come from, and makes the images for your posts from it." },
      { q: "Does it post or run ads for me?", a: "Not yet. Posting to social accounts and running Meta and Google ads are coming soon. Each opens once that platform approves Leedza. Until then, you post from the plan yourself." },
      { q: "What are credits?", a: "Credits pay for work beyond writing the plan, such as images, videos and changes. The button shows the cost before you press it. If an image fails, you get its credits back." },
      { q: "Can I cancel or get a refund?", a: "Cancel any time from Billing. If you change your mind about your first payment, ask within 7 days for a full refund, as long as you’ve used almost none of its credits." },
    ],
  },
  end: {
    title: "Start with your website.",
    body: "Enter its address on leedza.com and see which products Leedza finds.",
    questions: "Questions? Write to",
  },
};

/** The made-up shop from leedza.com's own pictures. Always shown with the "Sample data" label. */
export const samplePlan = {
  label: "Sample data",
  shop: "Northfield Goods",
  product: "Waxed canvas backpack",
  summary: "Spend $4,500 over 3 months to win first orders, grow them and bring buyers back.",
  months: [
    { name: "First sales", budget: "$1,125", share: 25 },
    { name: "Sales growth", budget: "$1,575", share: 35 },
    { name: "Repeat sales", budget: "$1,800", share: 40 },
  ],
  found: "38 found on northfieldgoods.com",
  products: [
    { name: "Waxed canvas backpack", variants: "3 colours", status: "Plan ready", ready: true },
    { name: "Merino crew sock", variants: "6 colours", status: "Details complete", ready: false },
    { name: "Alpaca beanie", variants: "4 colours", status: "Details complete", ready: false },
    { name: "Trail running cap", variants: "2 sizes", status: "Add who buys it", ready: false },
  ],
  week: "21 to 27 December",
  tasks: [
    { day: "Tue 22", title: "A laptop stays dry on a wet ride", kind: "Instagram reel", done: true },
    { day: "Tue 22", title: "Waxed canvas backpack", kind: "Google search ad", done: true },
    { day: "Wed 23", title: "Three colours, one wet commute", kind: "TikTok post", done: false },
    { day: "Sat 26", title: "The first packs are out", kind: "Instagram story", done: false },
  ],
  post: {
    title: "Where will you take it in 2027?",
    kind: "Instagram post, 29 December",
    caption: "One bag, 52 weekends. Tell us your first trip.",
  },
};
