"use client";

import { createContext, useContext } from "react";
import type { Texts } from "@/lib/texts";

export const TextContext = createContext<Partial<Texts>>({});

/** Adds a page's texts to those of the layout around it. */
export default function TextProvider({ texts, children }: { texts: Partial<Texts>; children: React.ReactNode }) {
  const outer = useContext(TextContext);
  return <TextContext.Provider value={{ ...outer, ...texts }}>{children}</TextContext.Provider>;
}
