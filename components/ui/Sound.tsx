"use client";

import { useEffect } from "react";
import { startSound } from "@/hooks/useSound";

/** Listens for the first click and for button taps. Draws nothing. */
export default function Sound() {
  useEffect(() => startSound(), []);
  return null;
}
