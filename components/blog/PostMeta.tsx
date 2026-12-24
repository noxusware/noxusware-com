"use client";

import { useLanguage } from "@/hooks/useLanguage";
import type { PostPreview } from "@/lib/blog";
import { getBlogText } from "@/lib/pages/blog";
import { cn } from "@/lib/utils";

/** Subject, date and reading time on one line. */
export default function PostMeta({ post, className }: { post: PostPreview; className?: string }) {
  const { lang } = useLanguage();
  const locale = lang === "en" ? "en-IN" : lang;
  // UTC, so the date does not move with the reader's time zone.
  const date = new Intl.DateTimeFormat(`${locale}-u-nu-latn`, { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(post.date),
  );
  return (
    <p className={cn("flex flex-wrap gap-x-5 gap-y-1 text-muted", className)}>
      <span className="font-medium text-ink">{post.text[lang].category}</span>
      <time dateTime={post.date}>{date}</time>
      <span>{getBlogText(lang).minutes(post.minutes)}</span>
    </p>
  );
}
