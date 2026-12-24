"use client";

import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { useLanguage } from "@/hooks/useLanguage";
import { LEEDZA_URL } from "@/lib/leedza";
import { getAccountText } from "@/lib/pages/account";
import { tp } from "@/lib/pages-i18n";
import { cn } from "@/lib/utils";

/** The parts the login and register forms share. */

export const textLink = "font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink";

export function Field({
  id,
  label,
  hint,
  className,
  children,
  ...input
}: ComponentProps<"input"> & { id: string; label: string; hint?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label} {hint ? <span className="font-normal text-muted">({hint})</span> : null}
      </label>
      <div className="relative">
        <input
          id={id}
          className={cn(
            "h-13 w-full rounded-xl border border-line bg-surface px-4 text-base text-ink outline-none transition-colors placeholder:text-muted focus:border-ink focus-visible:ring-1 focus-visible:ring-ink",
            className,
          )}
          {...input}
        />
        {children}
      </div>
    </div>
  );
}

/** Sits inside a password field and shows or hides what was typed. */
export function ShowButton({ shown, onToggle }: { shown: boolean; onToggle: () => void }) {
  const { lang } = useLanguage();
  const c = getAccountText(lang);
  return (
    <button
      type="button"
      onClick={onToggle}
      className="absolute inset-y-0 end-0 min-w-11 px-4 text-sm font-medium text-muted transition-colors hover:text-ink"
    >
      {shown ? c.hide : c.show}
    </button>
  );
}

export function FormError({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="border-s-2 border-ink ps-3 text-sm font-medium">
      {children}
    </p>
  );
}

export function SubmitButton({ busy, children }: { busy: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="min-h-13 w-full rounded-full bg-ink px-7 py-3 font-semibold text-canvas transition-transform hover:-translate-y-0.5 disabled:opacity-60"
    >
      {children}
    </button>
  );
}

export function HomeLink() {
  const { lang } = useLanguage();
  return (
    <Link href="/" className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-ink">
      {tp(lang, "backToHome")}
    </Link>
  );
}

export function LeedzaNote() {
  const { lang } = useLanguage();
  return (
    <p className="mt-6 border-t border-line pt-5 text-sm text-muted">
      {getAccountText(lang).leedzaNote}{" "}
      <a href={LEEDZA_URL} target="_blank" rel="noopener" className={cn(textLink, "inline-block py-3 -my-3")}>
        leedza.com
      </a>
    </p>
  );
}
