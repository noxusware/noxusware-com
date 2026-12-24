"use client";

import { useEffect } from "react";
import Lenis from "lenis";

const GLIDE = "noxusware-glide";

/** Glides to an element. Does nothing for people who asked for less motion. */
export const glideTo = (target: Element) => window.dispatchEvent(new CustomEvent(GLIDE, { detail: target }));

/** Soft, weighted wheel scrolling. Touch and reduced motion keep the browser's own scrolling. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1 });

    const glide = (target: Element) => {
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      lenis.scrollTo(target.getBoundingClientRect().top + window.scrollY - margin, { duration: 1.4 });
    };
    const onGlide = (e: Event) => glide((e as CustomEvent<Element>).detail);
    window.addEventListener(GLIDE, onGlide);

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
      glide(target);
      // The next Tab continues from here. Empty elements only mark a place to scroll to.
      if (!target.childElementCount) return;
      target.tabIndex = -1;
      target.style.outline = "none";
      target.focus({ preventScroll: true });
    };
    window.addEventListener("click", onClick, true);

    return () => {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener(GLIDE, onGlide);
      lenis.destroy();
    };
  }, []);

  return null;
}
