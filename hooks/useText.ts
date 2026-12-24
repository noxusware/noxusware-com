"use client";

import { useContext } from "react";
import { TextContext } from "@/components/TextProvider";
import type { TextName, Texts } from "@/lib/texts";

/** One of the page's texts, in the visitor's language. New ones go in `pageTexts` in lib/texts.ts. */
export function useText<K extends TextName>(name: K): Texts[K] {
  const text = useContext(TextContext)[name];
  if (!text) throw new Error(`This page is not given the text "${name}". Add it to pageTexts in lib/texts.ts.`);
  return text as Texts[K];
}
