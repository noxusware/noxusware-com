"use client";

import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

const subscribe = (callback: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};

/** True when the visitor asked their device for less motion. Matches the server on first render. */
export function useStill() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}
