"use client";

import { useEffect, useState } from "react";

/** Which of these sections the visitor has scrolled into last. `ids` is one string, separated by spaces. */
export function useSection(ids: string) {
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    const places = ids.split(" ").flatMap((id) => document.getElementById(id) ?? []);
    if (!places.length) return;
    // Watches everything above the middle of the screen, so it fires when a section's top crosses that line,
    // even in one jump, and not on every scroll.
    const watch = new IntersectionObserver(
      () => {
        // The menu's order is not always the page's order, so the nearest one above decides.
        const passed = places
          .map((el) => ({ id: el.id, top: el.getBoundingClientRect().top }))
          .filter(({ top }) => top <= window.innerHeight * 0.45 + 1)
          .sort((a, b) => b.top - a.top);
        setSection(passed[0]?.id ?? null);
      },
      { rootMargin: "1000000px 0px -55% 0px" },
    );
    places.forEach((el) => watch.observe(el));
    return () => watch.disconnect();
  }, [ids]);

  return section;
}
