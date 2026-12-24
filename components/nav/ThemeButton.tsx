"use client";

import { useId, useRef } from "react";

/** Sun and moon in one drawing. The new colours spread over the page from the button. */
export default function ThemeButton({ label }: { label: string }) {
  /** The menu shows this button twice, and a hidden copy's mask cannot be borrowed. */
  const mask = useId();
  const button = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    const root = document.documentElement;
    const swap = () => {
      const dark = root.classList.toggle("dark");
      localStorage.setItem("noxusware_theme", dark ? "dark" : "light");
    };
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !document.startViewTransition || !button.current) return swap();

    const box = button.current.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document
      .startViewTransition(swap)
      .ready.then(() =>
        root.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
          { duration: 550, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      // A second press skips the first animation, which is fine.
      .catch(() => {});
  };

  return (
    <button ref={button} type="button" aria-label={label} onClick={toggle} className="nav-round theme-button">
      <svg viewBox="0 0 24 24" className="size-[1.15rem]" aria-hidden="true">
        <mask id={mask}>
          <rect width="24" height="24" fill="#fff" />
          <circle className="moon-bite" cx="17" cy="8" r="7" fill="#000" />
        </mask>
        <circle className="sun-disc" cx="12" cy="12" r="9" fill="currentColor" mask={`url(#${mask})`} />
        <path
          className="sun-rays"
          d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.7 1.7M17.7 17.7l1.7 1.7M4.6 19.4l1.7-1.7M17.7 6.3l1.7-1.7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
