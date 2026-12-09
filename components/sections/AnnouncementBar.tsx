"use client";

import { useLanguage } from "@/hooks/useLanguage";

export default function AnnouncementBar() {
  const { content } = useLanguage();
  const a = content.announcement;
  return (
    <div className="relative z-50 border-b border-line bg-surface">
      <div className="container-x flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5 text-sm">
        <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-canvas">
          {a.pill}
        </span>
        <span className="text-muted">{a.text}</span>
        <a href={a.href} className="font-semibold text-accent hover:text-ink">
          {a.cta} →
        </a>
      </div>
    </div>
  );
}
