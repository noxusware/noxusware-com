"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** A button with a list under it. A mouse passing over opens it, a click keeps it open. */
export default function Menu({
  id,
  label,
  button,
  buttonClass,
  align = "start",
  children,
}: {
  id: string;
  /** Spoken name, when the button's own text is not enough. */
  label?: string;
  button: React.ReactNode;
  buttonClass: string;
  align?: "start" | "end";
  children: (close: () => void) => React.ReactNode;
}) {
  const [state, setState] = useState<"closed" | "hover" | "kept">("closed");
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const isOpen = state !== "closed";

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (root.current?.contains(document.activeElement)) trigger.current?.focus();
      setState("closed");
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setState("closed");
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [isOpen]);

  return (
    <div
      ref={root}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setState((s) => (s === "closed" ? "hover" : s));
      }}
      onPointerLeave={() => setState((s) => (s === "hover" ? "closed" : s))}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setState("closed");
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-label={label}
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={() => setState((s) => (s === "kept" ? "closed" : "kept"))}
        className={buttonClass}
      >
        {button}
        <Chevron open={isOpen} />
      </button>
      <div
        id={id}
        className={cn(
          "absolute top-full z-10 pt-3 transition-[opacity,translate,visibility] duration-200 ease-out motion-reduce:transition-none",
          align === "end" ? "end-0" : "start-0",
          isOpen ? "translate-y-0" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <div className="rounded-2xl border border-line bg-surface p-2 shadow-2xl">{children(() => setState("closed"))}</div>
      </div>
    </div>
  );
}

export function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className={cn("ms-1.5 size-3 shrink-0 transition-transform duration-300 motion-reduce:transition-none", open && "rotate-180")}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
    </svg>
  );
}
