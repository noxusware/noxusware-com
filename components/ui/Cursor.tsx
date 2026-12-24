"use client";

import { useEffect, useRef } from "react";

type Mode = "idle" | "link" | "text" | "range" | "native";

const LINK =
  "a[href], button:not(:disabled), select, summary, label, input, [role='tab'], [role='button']";
const TEXT =
  "textarea, [contenteditable='true'], input:not([type='checkbox'], [type='radio'], [type='button'], [type='submit'], [type='reset'], [type='file'], [type='color'])";

/** Ring size in each mode, as a share of its full size in globals.css. */
const SIZE: Record<Mode, number> = { idle: 0.6, link: 1, text: 0.25, range: 1.15, native: 0.6 };
const MAX_PULL = 9;

function modeOf(el: Element): Mode {
  if (el.closest("video, iframe")) return "native";
  if (el.closest("input[type='range']")) return "range";
  if (el.closest(TEXT)) return "text";
  return el.closest(LINK) ? "link" : "idle";
}

/** The button or link under the pointer, if it is pill-shaped. */
function pillOf(el: Element) {
  const button = el.closest("a[href], button:not(:disabled)");
  if (!button) return null;
  const { height } = button.getBoundingClientRect();
  return parseFloat(getComputedStyle(button).borderTopLeftRadius) >= height / 2 ? button : null;
}

const clamp = (n: number, max: number) => Math.max(-max, Math.min(max, n));

/** A dot exactly on the pointer and a ring that follows it on a spring. Mouse and pen only. */
export default function Cursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const pointRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const point = pointRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!root || !point || !ring || !label) return;

    const page = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0 };
    const at = { x: 0, y: 0, size: SIZE.idle };
    const speed = { x: 0, y: 0, size: 0 };
    let mode: Mode = "idle";
    let under: EventTarget | null = null;
    let pill: Element | null = null;
    let pressed = false;
    let visible = false;
    let raf = 0;
    let last = 0;

    const frame = (now: number) => {
      const goal = { ...pointer, size: SIZE[mode] * (pressed ? 0.75 : 1) };
      if (pill?.isConnected) {
        const box = pill.getBoundingClientRect();
        goal.x += clamp((box.left + box.width / 2 - pointer.x) * 0.25, MAX_PULL);
        goal.y += clamp((box.top + box.height / 2 - pointer.y) * 0.25, MAX_PULL);
      }

      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      // Short steps keep the springs the same at any frame rate.
      const steps = Math.ceil(dt / 0.008);
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        speed.x += ((goal.x - at.x) * 380 - speed.x * 32) * h;
        speed.y += ((goal.y - at.y) * 380 - speed.y * 32) * h;
        speed.size += ((goal.size - at.size) * 420 - speed.size * 24) * h;
        at.x += speed.x * h;
        at.y += speed.y * h;
        at.size += speed.size * h;
      }

      const pace = Math.hypot(speed.x, speed.y);
      const settled =
        pace < 4 &&
        Math.hypot(goal.x - at.x, goal.y - at.y) < 0.1 &&
        Math.abs(speed.size) < 0.02 &&
        Math.abs(goal.size - at.size) < 0.002;
      const rest = settled || reduced.matches;
      if (rest) {
        Object.assign(at, goal);
        Object.assign(speed, { x: 0, y: 0, size: 0 });
      }

      const stretch = rest ? 0 : Math.min(0.28, pace / 6000);
      const angle = rest ? 0 : Math.atan2(speed.y, speed.x);
      point.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`;
      ring.style.transform = `translate3d(${at.x}px, ${at.y}px, 0) rotate(${angle}rad) scale(${at.size * (1 + stretch)}, ${at.size * (1 - stretch * 0.6)})`;
      raf = rest ? 0 : requestAnimationFrame(frame);
    };

    const wake = () => {
      if (raf) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };

    const show = (on: boolean) => {
      if (on === visible) return;
      visible = on;
      root.toggleAttribute("data-visible", on);
      if (!on) return;
      // Appear on the pointer instead of flying in from where it was last seen.
      at.x = pointer.x;
      at.y = pointer.y;
      speed.x = speed.y = 0;
    };

    const hide = () => {
      pressed = false;
      under = null;
      show(false);
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "touch") return hide();
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pressed = e.buttons > 0;

      if (e.target !== under && e.target instanceof Element) {
        under = e.target;
        mode = modeOf(e.target);
        const text = e.target.closest("[data-cursor]")?.getAttribute("data-cursor");
        if (text) label.textContent = text;
        if (text && mode === "idle") mode = "link";
        pill = mode === "link" ? pillOf(e.target) : null;
        root.dataset.mode = mode;
        root.toggleAttribute("data-label", Boolean(text));
      }

      page.classList.add("has-cursor");
      show(mode !== "native");
      wake();
    };

    // pointerover also reports what scrolls under a pointer that is standing still.
    const events = ["pointermove", "pointerover", "pointerdown", "pointerup"] as const;
    const options = { passive: true, capture: true };
    events.forEach((name) => window.addEventListener(name, onPointer, options));
    window.addEventListener("pointercancel", hide, options);
    page.addEventListener("pointerleave", hide);

    return () => {
      cancelAnimationFrame(raf);
      events.forEach((name) => window.removeEventListener(name, onPointer, options));
      window.removeEventListener("pointercancel", hide, options);
      page.removeEventListener("pointerleave", hide);
      page.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" data-mode="idle" className="cursor-root">
      <div ref={ringRef} className="cursor-ring" />
      <div ref={pointRef} className="cursor-point">
        <span className="cursor-dot" />
        <span className="cursor-caret" />
        <svg viewBox="0 0 44 16" className="cursor-arrows" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 3 3 8l5 5M36 3l5 5-5 5" stroke="#fff" strokeWidth="4" />
          <path d="M8 3 3 8l5 5M36 3l5 5-5 5" stroke="#1d1d1f" strokeWidth="2" />
        </svg>
        <span ref={labelRef} className="cursor-label" />
      </div>
    </div>
  );
}
