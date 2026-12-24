"use client";

import Image from "next/image";
import { motion, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";

type Demo = { label: string; title: string; text: string; button: string };

/** How far `v` has come between `from` and `to`, from 0 to 1. */
const part = (v: number, from: number, to: number) => Math.min(1, Math.max(0, (v - from) / (to - from)));

const at = (x: number, y: number, w: number, h: number) => ({
  insetInlineStart: `${x}cqw`,
  top: `${y}cqw`,
  width: `${w}cqw`,
  height: `${h}cqw`,
});

const thumbs = [
  { x: 5, src: "/leedza/photos/laptop.webp" },
  { x: 35.7, src: "/leedza/photos/street.webp" },
  { x: 66.4, src: "/leedza/photos/beanie.webp" },
];

/** Pencil lines, in the order they are drawn. Same measures as `Screen`: 100 wide, 75 high. */
const pencil = [
  "M5 4.5H19V7.5H5Z",
  "M68 6H76M79 6H87M90 6H95",
  "M5 16.5H44M5 22.5H34",
  "M5 28.5H40",
  "M5 33.5H23V39.5H5Z",
  "M53 12H95V52H53Z",
  "M53 12L95 52M95 12L53 52",
  "M5 58H33.6V74M5 58V74",
  "M35.7 74V58H64.3V74",
  "M66.4 74V58H95V74",
];

function PencilLine({ d, i, p }: { d: string; i: number; p: MotionValue<number> }) {
  // The first lines are already there when the scene arrives.
  const start = (i - 3) * 0.024;
  const pathLength = useTransform(p, (v) => part(v, start, start + 0.05));
  const opacity = useTransform(p, (v) => (v > start ? 1 : 0));
  return <motion.path d={d} style={{ pathLength, opacity }} />;
}

/** The page as designed (flat colour) or as built (real pictures). */
function Screen({ demo, built }: { demo: Demo; built: boolean }) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", built ? "bg-canvas" : "bg-surface")}>
      <span className="absolute rounded-full bg-ink" style={at(5, 4.5, 3, 3)} />
      <span className="absolute rounded-full bg-ink" style={at(9, 5.4, 10, 1.2)} />
      {[68, 79, 90].map((x) => (
        <span key={x} className="absolute rounded-full bg-muted" style={at(x, 5.6, x === 90 ? 5 : 8, 0.8)} />
      ))}
      <div className="absolute flex flex-col items-start" style={at(5, 13, 45, 42)}>
        <p className="display text-[5.4cqw]">{demo.title}</p>
        <p className="mt-[2.4cqw] text-[2.2cqw] leading-[1.4] text-muted">{demo.text}</p>
        <span
          className={cn(
            "mt-[2.8cqw] rounded-full px-[3cqw] py-[1.4cqw] text-[2cqw] font-semibold leading-[1.4]",
            built ? "bg-ink text-canvas" : "border border-ink",
          )}
        >
          {demo.button}
        </span>
      </div>
      <span className="absolute overflow-hidden rounded-[1.4cqw] bg-accent/25" style={at(53, 12, 42, 40)}>
        {built ? (
          <Image src="/leedza/photos/backpack.webp" alt="" width={840} height={1120} className="h-full w-full object-cover object-[50%_70%]" />
        ) : null}
      </span>
      {thumbs.map((thumb, i) => (
        <span
          key={thumb.src}
          className={cn("absolute overflow-hidden rounded-[1.4cqw]", i === 1 ? "bg-ink/20" : "bg-accent/15")}
          style={at(thumb.x, 58, 28.6, 24)}
        >
          {built ? <Image src={thumb.src} alt="" width={840} height={1120} className="h-full w-full object-cover" /> : null}
        </span>
      ))}
    </div>
  );
}

/** A layer that is uncovered from the reading side, with a green edge while it moves. */
function Wipe({
  p,
  from,
  to,
  rtl,
  children,
}: {
  p: MotionValue<number>;
  from: number;
  to: number;
  rtl: boolean;
  children: React.ReactNode;
}) {
  const clipPath = useTransform(p, (v) => {
    const rest = `${(1 - part(v, from, to)) * 100}%`;
    return rtl ? `inset(0 0 0 ${rest})` : `inset(0 ${rest} 0 0)`;
  });
  const left = useTransform(p, (v) => {
    const done = part(v, from, to) * 100;
    return `${rtl ? 100 - done : done}%`;
  });
  const opacity = useTransform(p, (v) => (v > from && v < to ? 1 : 0));
  return (
    <>
      <motion.div className="absolute inset-0" style={{ clipPath }}>
        {children}
      </motion.div>
      <motion.span className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-accent" style={{ left, opacity }} />
    </>
  );
}

/**
 * One web page going from pencil lines to finished. `p` runs from 0 to 1 over the four steps:
 * sketched, designed, built, live (address turns green and the phone version arrives).
 */
export default function PageBuild({ p, demo, rtl }: { p: MotionValue<number>; demo: Demo; rtl: boolean }) {
  const live = useTransform(p, (v) => part(v, 0.78, 0.84));
  const phoneY = useTransform(p, (v) => `${(1 - part(v, 0.79, 0.93)) * 24}cqw`);
  const phoneOpacity = useTransform(p, (v) => part(v, 0.79, 0.87));

  return (
    <figure className="mx-auto w-[min(100%,44svh)] sm:w-[min(100%,56svh)] lg:w-[min(100%,92svh)]">
      <div role="img" aria-label={demo.label} className="relative w-full pb-3 @container">
        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="flex h-[6cqw] items-center gap-[1.4cqw] border-b border-line px-[2.4cqw]">
            <span className="relative h-[1.6cqw] w-[1.6cqw] rounded-full bg-line">
              <motion.span className="absolute inset-0 rounded-full bg-accent" style={{ opacity: live }} />
            </span>
            <span className="relative h-[3cqw] w-[36cqw] overflow-hidden rounded-full bg-canvas">
              <motion.span
                dir="ltr"
                className="absolute inset-0 px-[1.6cqw] text-start text-[1.9cqw] leading-[3cqw] text-ink"
                style={{ opacity: live }}
              >
                your-shop.example
              </motion.span>
            </span>
          </div>
          <div className="relative h-[75cqw] overflow-hidden">
            <svg
              viewBox="0 0 100 75"
              className="absolute inset-0 h-full w-full fill-none stroke-ink rtl:-scale-x-100"
              strokeWidth={0.35}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {pencil.map((d, i) => (
                <PencilLine key={d} d={d} i={i} p={p} />
              ))}
            </svg>
            <Wipe p={p} from={0.27} to={0.46} rtl={rtl}>
              <Screen demo={demo} built={false} />
            </Wipe>
            <Wipe p={p} from={0.52} to={0.71} rtl={rtl}>
              <Screen demo={demo} built />
            </Wipe>
          </div>
        </div>
        <motion.div
          className="absolute bottom-0 end-[3cqw] flex h-[46cqw] w-[23cqw] flex-col overflow-hidden rounded-[3cqw] border-[0.7cqw] border-ink bg-canvas p-[1.6cqw]"
          style={{ y: phoneY, opacity: phoneOpacity }}
        >
          <span className="flex items-center justify-between py-[0.6cqw]">
            <span className="h-[1.8cqw] w-[1.8cqw] rounded-full bg-ink" />
            <span className="h-[0.6cqw] w-[3cqw] rounded-full bg-ink" />
          </span>
          <span className="mt-[1.2cqw] min-h-0 flex-1 overflow-hidden rounded-[1.2cqw]">
            <Image src="/leedza/photos/backpack.webp" alt="" width={840} height={1120} className="h-full w-full object-cover object-[50%_70%]" />
          </span>
          <span className="display mt-[1.6cqw] text-[2.9cqw]">{demo.title}</span>
          <span className="mt-[1.4cqw] rounded-full bg-ink py-[0.9cqw] text-center text-[1.6cqw] font-semibold leading-[1.4] text-canvas">
            {demo.button}
          </span>
        </motion.div>
      </div>
      <figcaption className="mt-2 text-xs text-muted lg:text-sm">{demo.label}</figcaption>
    </figure>
  );
}
