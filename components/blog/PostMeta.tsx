"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { useText } from "@/hooks/useText";
import type { PostPreview } from "@/lib/blog";
import { cn } from "@/lib/utils";

/** Subject, date and reading time on one line. */
export default function PostMeta({ post, className }: { post: PostPreview; className?: string }) {
  const { lang } = useLanguage();
  const text = useText("blog");
  const locale = lang === "en" ? "en-IN" : lang;
  // UTC, so the date does not move with the reader's time zone.
  const date = new Intl.DateTimeFormat(`${locale}-u-nu-latn`, { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(post.date),
  );
  return (
    <p className={cn("flex flex-wrap gap-x-5 gap-y-1 text-muted", className)}>
      <span className="font-medium text-ink">{post.text.category}</span>
      <time dateTime={post.date}>{date}</time>
      <span>{text.minutes.replace("{n}", String(post.minutes))}</span>
    </p>
  );
}
