"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "@/components/nav/LocalLink";
import { useLanguage } from "@/hooks/useLanguage";
import { onChoice, readChoice, saveChoice, startAnalytics, stopAnalytics, track } from "@/lib/analytics";
import { getConsentText } from "@/lib/pages/consent";
import { getShellText } from "@/lib/pages/shell";

const button = "min-h-11 flex-1 rounded-full border border-ink px-5 py-2 font-semibold transition-colors hover:bg-ink hover:text-canvas";

/** Asks before anything is loaded from Google Analytics. Both answers look the same on purpose. */
export default function Consent() {
  const { lang } = useLanguage();
  const text = getConsentText(lang);
  // The exported page does not know the answer, so it shows nothing until the browser does.
  const choice = useSyncExternalStore(onChoice, readChoice, () => null);

  useEffect(() => {
    if (choice === "yes") startAnalytics();
    else if (choice) stopAnalytics();
  }, [choice]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
      if (link?.hostname === "wa.me") track("whatsapp_click");
      if (link?.hostname === "leedza.com") track("leedza_open");
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  if (choice !== "ask") return null;
  return (
    <section
      aria-labelledby="consent-title"
      className="fixed inset-x-4 bottom-22 z-[60] rounded-3xl border border-line bg-surface p-5 text-ink shadow-2xl sm:bottom-5 sm:left-auto sm:right-24 sm:w-96"
    >
      <h2 id="consent-title" className="text-lg font-semibold tracking-tight">
        {text.title}
      </h2>
      <p className="mt-2 leading-relaxed text-muted">
        {text.body}{" "}
        <Link href="/privacy" className="text-ink underline underline-offset-4">
          {getShellText(lang).privacy}
        </Link>
      </p>
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={() => saveChoice("no")} className={button}>
          {text.decline}
        </button>
        <button type="button" onClick={() => saveChoice("yes")} className={button}>
          {text.accept}
        </button>
      </div>
    </section>
  );
}
