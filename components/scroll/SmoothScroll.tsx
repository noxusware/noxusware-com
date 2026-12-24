"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Soft, weighted wheel scrolling. Touch and reduced motion keep the browser's own scrolling. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1 });

    // Links to a place on this page glide there. Runs before the router, which would jump as well.
    const onClick = (e: MouseEvent) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.<HTMLAnchorElement>("a[href*='#']");
      if (!link || link.target === "_blank" || link.origin !== location.origin) return;
      const samePage = link.pathname.replace(/\/$/, "") === location.pathname.replace(/\/$/, "");
      const target = link.hash.length > 1 && document.getElementById(link.hash.slice(1));
      if (!samePage || !target) return;
      e.preventDefault();
      window.history.pushState(null, "", link.hash);
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      lenis.scrollTo(target.getBoundingClientRect().top + window.scrollY - margin, { duration: 1.4 });
    };
    window.addEventListener("click", onClick, true);

    return () => {
      window.removeEventListener("click", onClick, true);
      lenis.destroy();
    };
  }, []);

  return null;
}
