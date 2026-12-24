"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { glideTo } from "@/components/scroll/SmoothScroll";
import { useLanguage } from "@/hooks/useLanguage";
import { useStill } from "@/hooks/useStill";
import { languages } from "@/lib/i18n";
import { getFilmText } from "@/lib/leedza-film";
import { cn } from "@/lib/utils";

const PHONE = "(max-width: 767px)";

/**
 * The two-minute film. It grows into the frame, holds there and plays by itself, then pauses and
 * fades as it is scrolled away. With reduced motion it is an ordinary player that waits to be started.
 */
export default function Film() {
  const { lang } = useLanguage();
  const s = getFilmText(lang);
  const still = useStill();
  const scene = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  /** The film is locked in the frame, so it should be running. */
  const wanted = useRef(false);
  /** The visitor paused it, or it ended: scrolling must not start it again. */
  const held = useRef(false);
  /** The next pause event comes from scrolling, not from the visitor. */
  const ours = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [silent, setSilent] = useState(false);

  const { scrollYProgress: arriving } = useScroll({ target: scene, offset: ["start end", "start start"] });
  const { scrollYProgress: leaving } = useScroll({ target: scene, offset: ["end end", "end start"] });
  const scale = useTransform(arriving, [0.2, 1], [0.7, 1]);
  const opacity = useTransform(leaving, [0.05, 0.6], [1, 0]);

  const start = useCallback(async () => {
    const v = video.current;
    if (!v || held.current) return;
    try {
      await v.play();
    } catch (error) {
      // Browsers refuse sound until the visitor has clicked somewhere. Silent is allowed.
      if (!(error instanceof DOMException) || error.name !== "NotAllowedError" || !wanted.current) return;
      v.muted = true;
      setSilent(true);
      v.play().catch(() => {});
    }
  }, []);

  const stop = useCallback(() => {
    const v = video.current;
    if (!v || v.paused) return;
    ours.current = true;
    v.pause();
  }, []);

  const check = useCallback(() => {
    // With reduced motion the visitor starts it, and it only stops once it is out of sight.
    if (still) {
      if (leaving.get() >= 1 || arriving.get() <= 0) stop();
      return;
    }
    const locked = arriving.get() > 0.97 && leaving.get() < 0.06;
    // Started by hand before it locked: it still has to stop once it is scrolled away.
    if (leaving.get() >= 0.06 || arriving.get() < 0.5) {
      wanted.current = false;
      clearTimeout(timer.current);
      stop();
      return;
    }
    if (locked === wanted.current) return;
    wanted.current = locked;
    clearTimeout(timer.current);
    // The short wait keeps it quiet when a menu link glides past.
    if (locked) timer.current = setTimeout(start, 250);
    else stop();
  }, [still, arriving, leaving, start, stop]);

  useMotionValueEvent(arriving, "change", check);
  useMotionValueEvent(leaving, "change", check);
  useEffect(() => {
    const frame = requestAnimationFrame(check);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer.current);
    };
  }, [check]);

  /** Moves on to the next section, after a moment on the last picture, if the film is still in view. */
  const moveOn = async () => {
    if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const next = scene.current?.closest("section")?.nextElementSibling;
      if (next && video.current?.ended && arriving.get() > 0.5 && leaving.get() < 0.06) glideTo(next);
    }, 700);
  };

  const soundOn = () => {
    const v = video.current;
    if (!v) return;
    v.muted = false;
    setSilent(false);
    v.play().catch(() => {});
    v.focus();
  };

  return (
    <section id="film" className="scroll-mt-20 pb-16 pt-10">
      <h2 className="display container-x text-center text-[clamp(2.4rem,6vw,5.6rem)]">{s.title}</h2>
      <div ref={scene} className={still ? "mt-10" : "relative h-[210svh]"}>
        <div className={cn("flex items-center justify-center", !still && "sticky top-0 h-svh pb-4 pt-22")}>
          <motion.div
            style={still ? { scale: 1, opacity: 1 } : { scale, opacity }}
            className="relative aspect-video w-[min(calc(100%-1.5rem),calc((100svh-7rem)*16/9))] overflow-hidden rounded-2xl bg-black md:rounded-[2rem]"
          >
            <video
              ref={video}
              className="h-full w-full"
              // The site draws its own pointer, which full screen would leave out.
              style={{ cursor: "auto" }}
              poster="/leedza/video/poster.webp"
              preload="none"
              aria-label={s.title}
              controls
              playsInline
              onPlay={() => {
                held.current = false;
              }}
              onPause={() => {
                if (!ours.current) held.current = true;
                ours.current = false;
              }}
              onEnded={moveOn}
              onVolumeChange={(e) => {
                if (!e.currentTarget.muted) setSilent(false);
              }}
            >
              {/* The browser takes the first one it can play: smaller pictures for phones, and AV1 where it is known. */}
              <source media={PHONE} src="/leedza/video/leedza-guide-phone-av1.mp4" type='video/mp4; codecs="av01.0.04M.08, mp4a.40.2"' />
              <source media={PHONE} src="/leedza/video/leedza-guide-phone.mp4" type="video/mp4" />
              <source src="/leedza/video/leedza-guide-av1.mp4" type='video/mp4; codecs="av01.0.08M.08, mp4a.40.2"' />
              <source src="/leedza/video/leedza-guide.mp4" type="video/mp4" />
              {/* Off until chosen in the player: the film has its own words on screen. */}
              {languages.map((l) => (
                <track
                  key={l.code}
                  kind="captions"
                  src={`/leedza/video/${l.code}.vtt`}
                  srcLang={l.code}
                  label={l.native}
                />
              ))}
            </video>
            {silent ? (
              <button
                type="button"
                onClick={soundOn}
                className="absolute end-3 top-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-black md:end-6 md:top-6 md:text-base"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" />
                  <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
                </svg>
                {s.sound}
              </button>
            ) : null}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
