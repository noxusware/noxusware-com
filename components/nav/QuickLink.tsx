"use client";

import { useState, type ComponentProps } from "react";
import Link from "@/components/nav/LocalLink";

/**
 * A link that fetches its page when someone points at it, touches it or tabs to it, not when it is merely on
 * screen. The menu and footer link to every page, so otherwise each visit would download the whole site.
 */
export default function QuickLink({ onPointerEnter, onFocus, ...props }: ComponentProps<typeof Link>) {
  const [wanted, setWanted] = useState(false);
  return (
    <Link
      {...props}
      prefetch={wanted ? null : false}
      onPointerEnter={(e) => {
        setWanted(true);
        onPointerEnter?.(e);
      }}
      onFocus={(e) => {
        setWanted(true);
        onFocus?.(e);
      }}
    />
  );
}
