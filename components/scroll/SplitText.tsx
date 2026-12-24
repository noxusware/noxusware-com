"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { useLanguage } from "@/hooks/useLanguage";

/** Joined scripts and conjuncts break when split by letter, so only these split that finely. */
const LETTER_LANGS = ["en", "es", "fr"];
/** Written without spaces. A space in these texts only marks where a line may break. */
const UNSPACED_LANGS = ["zh", "ja"];

function Piece({
  text,
  progress,
  range,
}: {
  text: string;
  progress: MotionValue<number>;
  /** Start and end of this piece's change, and whether it appears or leaves. */
  range: { from: number; to: number; leave: boolean };
}) {
  const opacity = useTransform(progress, [range.from, range.to], range.leave ? [1, 0] : [0, 1]);
  const y = useTransform(progress, [range.from, range.to], range.leave ? ["0em", "-0.18em"] : ["0.22em", "0em"]);
  return (
    <motion.span className="inline-block whitespace-pre" style={{ opacity, y }}>
      {text}
    </motion.span>
  );
}

/** Text whose letters appear or leave one after another as `progress` goes through `from`–`to`. */
export default function SplitText({
  text,
  progress,
  from,
  to,
  leave = false,
}: {
  text: string;
  progress: MotionValue<number>;
  from: number;
  to: number;
  leave?: boolean;
}) {
  const { lang } = useLanguage();
  const byLetter = LETTER_LANGS.includes(lang);
  const unspaced = UNSPACED_LANGS.includes(lang);
  const words = text.split(" ").map((w) => (byLetter ? [...w] : [w]));
  const total = words.reduce((n, w) => n + w.length, 0);
  const starts = words.map((_, i) => words.slice(0, i).reduce((n, w) => n + w.length, 0));
  const piece = (to - from) * 0.35;
  const at = (n: number) => from + ((to - from - piece) * n) / Math.max(1, total - 1);

  return (
    <>
      <span className="sr-only">{unspaced ? text.replaceAll(" ", "") : text}</span>
      <span aria-hidden="true" className="[word-spacing:0.08em]">
        {words.map((pieces, w) => (
          <span key={w}>
            <span className="inline-block whitespace-nowrap">
              {pieces.map((p, i) => {
                // Leaving text goes last letter first, as if it were being untyped.
                const order = leave ? total - 1 - (starts[w] + i) : starts[w] + i;
                return (
                  <Piece
                    key={i}
                    text={p}
                    progress={progress}
                    range={{ from: at(order), to: at(order) + piece, leave }}
                  />
                );
              })}
            </span>
            {unspaced ? <wbr /> : " "}
          </span>
        ))}
      </span>
    </>
  );
}
