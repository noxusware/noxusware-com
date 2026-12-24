"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { useLanguage } from "@/hooks/useLanguage";
import { localePath } from "@/lib/locale";

/** A link inside the site. Write the English address; it leads to the page in the visitor's language. */
export default function LocalLink({ href, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const { lang } = useLanguage();
  return <Link {...props} href={localePath(href, lang)} />;
}
