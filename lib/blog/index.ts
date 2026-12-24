import type { BlogPost, BlogText } from "@/lib/blog/types";
import type { Lang } from "@/lib/i18n";
import marketingPlan from "@/lib/blog/three-month-marketing-plan";
import smallBudget from "@/lib/blog/split-a-small-marketing-budget";
import launchChecklist from "@/lib/blog/website-launch-checklist";

/** Newest first. */
export const posts: BlogPost[] = [marketingPlan, smallBudget, launchChecklist].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export const getPost = (slug: string) => posts.find((post) => post.slug === slug);

/** A post without its body: all that a link to it needs, so pages do not carry every article. */
export type PostPreview = Omit<BlogPost, "text"> & { text: Record<Lang, Omit<BlogText, "blocks">> };

export function toPreview({ text, ...post }: BlogPost): PostPreview {
  const short = Object.fromEntries(
    Object.entries(text).map(([lang, { title, summary, category, coverAlt }]) => [
      lang,
      { title, summary, category, coverAlt },
    ]),
  ) as PostPreview["text"];
  return { ...post, text: short };
}
