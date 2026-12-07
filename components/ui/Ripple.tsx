"use client";

import { useEffect } from "react";

export default function Ripple() {
  useEffect(() => {
    const onClick = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("a, button")) return;

      const ripple = document.createElement("span");
      ripple.className = "ripple-fx";
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    };

    document.addEventListener("pointerdown", onClick);
    return () => document.removeEventListener("pointerdown", onClick);
  }, []);

  return null;
}
