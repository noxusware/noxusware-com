"use client";

import { useEffect, useRef, useState } from "react";
import { useStill } from "@/hooks/useStill";
import { cn } from "@/lib/utils";

const COUNT_MS = 600;
const ZOOM_MS = 1250;

/** The logo's bars, traced from logo.png (624 x 624). */
const LOGO = "M158 123V501M465.5 123V501M226 122L389.5 358V123M233.5 500V265L397.5 500";
const BAR = 36;
const LOGO_PX = 112;
/** The cover turns this colour as it opens. The page behind has the first colour, so the logo would vanish without it. */
const GREEN = "#1e6b52";
/** The point of the logo the camera flies through: the middle of a bar. */
const DOOR = { x: 307.75, y: 240 };

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Counts to 100, then the logo's bars open onto the page behind and the camera flies through one.
 * Drawn on a canvas, so the bars stay sharp at any size.
 */
export default function LoadingScreen() {
  const [count, setCount] = useState(0);
  const [gone, setGone] = useState(false);
  const still = useStill();
  const canvas = useRef<HTMLCanvasElement>(null);
  const cover = useRef<HTMLDivElement>(null);
  const full = count === 100;

  useEffect(() => {
    const start = performance.now();
    const timer = setInterval(() => {
      const p = Math.min(1, (performance.now() - start) / COUNT_MS);
      setCount(Math.round((1 - (1 - p) ** 2) * 100));
      if (p === 1) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!full || still) return;
    const board = canvas.current;
    const sheet = cover.current;
    const pen = board?.getContext("2d");
    if (!board || !sheet || !pen) return;

    const { backgroundColor, color } = getComputedStyle(sheet);
    const w = sheet.clientWidth;
    const h = sheet.clientHeight;
    const sharp = Math.min(window.devicePixelRatio || 1, 1.5);
    board.width = w * sharp;
    board.height = h * sharp;
    const logo = new Path2D(LOGO);
    const from = LOGO_PX / 624;
    // Large enough for one bar to cover the screen from corner to corner.
    const to = (Math.hypot(w, h) * 1.15) / BAR;

    let begun = 0;
    let frame = requestAnimationFrame(function draw(now) {
      begun ||= now;
      const t = clamp((now - begun) / ZOOM_MS);
      const back = Math.sin(clamp(t / 0.3) * Math.PI) * 0.14;
      const zoom = clamp((t - 0.16) / 0.84) ** 1.9;
      const size = from * (to / from) ** zoom * (1 - back);
      // The door starts where it sits in the logo and drifts to the middle of the screen.
      const drift = (1 - zoom) ** 3 * from * (1 - back);

      pen.setTransform(sharp, 0, 0, sharp, 0, 0);
      pen.globalCompositeOperation = "source-over";
      pen.globalAlpha = 1;
      pen.clearRect(0, 0, w, h);
      pen.fillStyle = backgroundColor;
      pen.fillRect(0, 0, w, h);
      pen.globalAlpha = clamp(t / 0.28);
      pen.fillStyle = GREEN;
      pen.fillRect(0, 0, w, h);
      pen.globalAlpha = 1;
      pen.translate(w / 2 + (DOOR.x - 312) * drift, h / 2 + (DOOR.y - 312) * drift);
      pen.scale(size, size);
      pen.translate(-DOOR.x, -DOOR.y);
      pen.lineWidth = BAR;
      pen.lineCap = pen.lineJoin = "round";
      pen.globalCompositeOperation = "destination-out";
      pen.stroke(logo);
      pen.globalCompositeOperation = "source-over";
      pen.globalAlpha = 1 - clamp((t - 0.15) / 0.25);
      pen.strokeStyle = color;
      pen.stroke(logo);

      // From here the canvas is the cover.
      sheet.style.backgroundColor = "transparent";
      board.style.visibility = "visible";
      if (t < 1) frame = requestAnimationFrame(draw);
      else setGone(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [full, still]);

  const done = still ? full : gone;

  return (
    <div
      ref={cover}
      aria-hidden="true"
      className={cn(
        "fixed inset-0 z-[200] grid place-items-center bg-canvas text-ink",
        full && "pointer-events-none",
        done && "opacity-0",
        done && (still ? "transition-opacity duration-500" : "invisible"),
      )}
    >
      <svg
        viewBox="0 0 624 624"
        width={LOGO_PX}
        height={LOGO_PX}
        fill="none"
        stroke="currentColor"
        strokeWidth={BAR}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn(full && !still && "opacity-0")}
      >
        <path d={LOGO} />
      </svg>
      <span
        className={cn(
          "absolute left-1/2 top-[calc(50%+4.5rem)] -translate-x-1/2 text-sm font-medium tabular-nums transition-opacity duration-200",
          full && "opacity-0",
        )}
      >
        {count}
      </span>
      <canvas ref={canvas} className="invisible absolute inset-0 h-full w-full" />
    </div>
  );
}
