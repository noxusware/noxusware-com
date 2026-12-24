"use client";

import { useEffect } from "react";

const MAX_LIVE = 6;
/** Slightly longer than the animation in globals.css. */
const LIFETIME = 750;
/** A finger that moved further than this was dragging, not tapping. */
const TAP_SLOP = 10;

/** Two rings spread from every click or tap. Pointer events, so keyboard clicks never draw one. */
export default function Ripple() {
  useEffect(() => {
    const live: HTMLElement[] = [];
    let downX = 0;
    let downY = 0;

    const draw = (x: number, y: number) => {
      if (live.length >= MAX_LIVE) live.shift()?.remove();
      const ripple = document.createElement("div");
      ripple.className = "ripple-fx";
      ripple.setAttribute("aria-hidden", "true");
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.appendChild(document.createElement("span"));
      document.body.appendChild(ripple);
      live.push(ripple);
      setTimeout(() => {
        ripple.remove();
        const i = live.indexOf(ripple);
        if (i >= 0) live.splice(i, 1);
      }, LIFETIME);
    };

    const onDown = (e: PointerEvent) => {
      if (!e.isPrimary || e.button !== 0) return;
      downX = e.clientX;
      downY = e.clientY;
      if (e.pointerType !== "touch") draw(downX, downY);
    };

    // A touch may turn into a scroll, so it only counts once the finger lifts.
    const onUp = (e: PointerEvent) => {
      if (!e.isPrimary || e.pointerType !== "touch") return;
      if (Math.hypot(e.clientX - downX, e.clientY - downY) < TAP_SLOP) draw(e.clientX, e.clientY);
    };

    const options = { passive: true, capture: true };
    window.addEventListener("pointerdown", onDown, options);
    window.addEventListener("pointerup", onUp, options);
    return () => {
      window.removeEventListener("pointerdown", onDown, options);
      window.removeEventListener("pointerup", onUp, options);
      live.forEach((ripple) => ripple.remove());
    };
  }, []);

  return null;
}
