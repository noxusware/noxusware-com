"use client";

import Marquee from "@/components/ui/Marquee";
import { useLanguage } from "@/hooks/useLanguage";

export default function Logos() {
  const { t, content } = useLanguage();
  return (
    <section className="border-b border-line py-10">
      <p className="container-x mb-6 font-mono text-xs uppercase tracking-[0.14em] text-muted">
        {t("builtFor")}
      </p>
      <Marquee items={content.segments} />
    </section>
  );
}
