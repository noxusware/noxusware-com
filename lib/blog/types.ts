import type { Lang } from "@/lib/i18n";

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "note"; text: string };

export type BlogText = {
  title: string;
  /** One or two sentences, also used as the search description. */
  summary: string;
  category: string;
  /** Alt text of the cover. */
  coverAlt: string;
  blocks: BlogBlock[];
};

export type BlogPost = {
  slug: string;
  /** ISO date. */
  date: string;
  /** Reading time in minutes. */
  minutes: number;
  /** Path under /public. */
  cover: string;
  text: Record<Lang, BlogText>;
};
