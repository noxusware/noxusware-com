/**
 * The Leedza page (/leedza): English copy, plans and the sample plan its pictures show.
 * Everything here must match leedza.com, except posting and running ads: Noxusware confirmed on
 * 24 December 2026 that Leedza does both, before leedza.com said so. Translations live in `leedza-i18n.ts`.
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
  byline: "Leedza, made by Noxusware",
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
      { title: "Social posts", body: "Instagram, Facebook, LinkedIn, TikTok and YouTube. Connect your accounts, approve a post, and Leedza publishes it on its day." },
      { title: "Paid ads", body: "Leedza runs your ads on Instagram and other social media, and plans your Google ads too. You approve each ad and its budget first." },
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
      { q: "What do I need to start?", a: "Only your website address. Leedza finds your products and services, you correct anything it got wrong, and it writes a 3-month plan for each one. The Free plan needs no card." },
      { q: "Will it post on Instagram for me?", a: "Yes. Connect Instagram and your other social accounts, and Leedza posts for you on the planned days. You approve each post first, so nothing goes out that you haven’t seen." },
      { q: "Can it run my ads too?", a: "Yes. Leedza runs ads on Instagram and other social media, using the audience, words and budget from your plan. You approve them before they start. What you spend on ads is separate from the price of Leedza." },
      { q: "Can I change what it writes?", a: "Yes. Say what you want in your own words, such as “make it more playful” or “move it to Friday”. You see the change first and keep it only if you like it." },
      { q: "How is this different from ChatGPT?", a: "Leedza starts from your website and your products. It keeps the plan together with its dates and budget, shows where outside figures come from, and makes the images for your posts from it." },
      { q: "How much does it cost?", a: "Free is $0: one plan a month for one brand, showing two weeks of posts and one ad. Paid plans start at $10 a month and show all three months." },
      { q: "What are credits?", a: "Credits pay for work beyond writing the plan, such as images, videos and changes. The button shows the cost before you press it. If an image fails, you get its credits back." },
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
    { name: "Brass door bells", variants: "3 sizes", status: "Details complete", ready: false },
    { name: "Alpaca beanie", variants: "4 colours", status: "Details complete", ready: false },
    { name: "Masala chai", variants: "2 sizes", status: "Add who buys it", ready: false },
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
