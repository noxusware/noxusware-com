"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A row of menu buttons with one highlight that glides to the button under the pointer or the
 * keyboard, and rests on the current one. Each button carries `data-nav`; `active` names the current one.
 */
export default function GlidingNav({
  active,
  label,
  className,
  children,
}: {
  active: string | null;
  label: string;
  className: string;
  children: React.ReactNode;
}) {
  const nav = useRef<HTMLElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState<string | null>(null);
  const shown = near ?? active;

  useEffect(() => {
    const row = nav.current;
    const mark = pill.current;
    if (!row || !mark) return;
    const place = () => {
      const item = shown && row.querySelector<HTMLElement>(`[data-nav="${CSS.escape(shown)}"]`);
      if (!item || !item.offsetWidth) {
        mark.style.opacity = "0";
        return;
      }
      // Coming out of hiding it appears in place; only a visible highlight glides.
      const jump = mark.style.opacity !== "1";
      if (jump) mark.style.transition = "opacity 0.2s";
      mark.style.width = `${item.offsetWidth}px`;
      mark.style.transform = `translateX(${item.getBoundingClientRect().left - row.getBoundingClientRect().left}px)`;
      mark.style.opacity = "1";
      if (jump) {
        void mark.offsetWidth;
        mark.style.transition = "";
      }
    };
    place();
    // Another language or a late font changes the widths.
    const sizes = new ResizeObserver(place);
    sizes.observe(row);
    return () => sizes.disconnect();
  }, [shown]);

  const find = (target: EventTarget) =>
    (target as Element).closest?.("[data-nav]")?.getAttribute("data-nav") ?? null;

  return (
    <nav
      ref={nav}
      aria-label={label}
      className={className}
      onPointerOver={(e) => {
        if (e.pointerType === "mouse") setNear((n) => find(e.target) ?? n);
      }}
      onPointerLeave={() => setNear(null)}
      onFocus={(e) => setNear(find(e.target))}
      onBlur={() => setNear(null)}
    >
      <span ref={pill} aria-hidden="true" className="nav-pill" style={{ opacity: 0 }} />
      {children}
    </nav>
  );
}
