"use client";

import type { ReactNode } from "react";
import Link from "@/components/nav/LocalLink";
import { motion } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import { useStill } from "@/hooks/useStill";
import { cn } from "@/lib/utils";

/** The pieces every ordinary page is built from, so they all share the look of Home and Leedza. */

const arrow = <span aria-hidden="true" className="rtl:-scale-x-100">→</span>;

/** A round button. `solid` is the main action of a screen, `outline` the second one. */
export function PillLink({
  href,
  children,
  variant = "solid",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "light";
  className?: string;
}) {
  const external = /^(https?:|mailto:)/.test(href);
  const classes = cn(
    "inline-flex min-h-13 items-center gap-2 rounded-full px-7 py-3 font-semibold transition-transform hover:-translate-y-0.5",
    variant === "solid" && "bg-ink text-canvas",
    variant === "outline" && "border border-line bg-surface text-ink",
    variant === "light" && "bg-[#f5f5f7] text-[#111]",
    className,
  );
  return external ? (
    <a href={href} className={classes} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
      {children} {arrow}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {children} {arrow}
    </Link>
  );
}

/** Top of a page: big headline, one paragraph, buttons, and an optional picture beside it. */
export function PageHero({
  title,
  lead,
  actions,
  media,
}: {
  title: string;
  lead?: ReactNode;
  actions?: ReactNode;
  media?: ReactNode;
}) {
  const still = useStill();
  // `animate` stays in both cases: the first render always starts lowered and must be raised. Never faded: the text would wait for the scripts.
  const enter = (delay: number) => ({
    initial: still ? (false as const) : { y: 36 },
    animate: { y: 0 },
    transition: still ? { duration: 0 } : { duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] as const },
  });
  return (
    <section
      className={cn(
        "container-x grid gap-12 pb-16 pt-20 md:pb-24 md:pt-28",
        media ? "lg:grid-cols-[1.35fr_1fr] lg:items-center" : undefined,
      )}
    >
      <div className="min-w-0">
        <motion.h1
          {...enter(0)}
          className={cn("display", media ? "text-[clamp(2.7rem,6vw,6rem)]" : "max-w-6xl text-[clamp(2.7rem,8vw,8rem)]")}
        >
          {title}
        </motion.h1>
        {lead ? (
          <motion.div {...enter(0.12)} className="mt-7 max-w-xl text-lg leading-snug text-muted md:text-xl">
            {lead}
          </motion.div>
        ) : null}
        {actions ? (
          <motion.div {...enter(0.2)} className="mt-9 flex flex-wrap gap-3">
            {actions}
          </motion.div>
        ) : null}
      </div>
      {media ? (
        <motion.div {...enter(0.2)} className="min-w-0">
          {media}
        </motion.div>
      ) : null}
    </section>
  );
}

/** An ordinary section with a large heading. */
export function PageSection({
  id,
  title,
  lead,
  children,
  className,
}: {
  id?: string;
  title?: string;
  lead?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("container-x scroll-mt-20 py-16 md:py-24", className)}>
      {title ? (
        <Reveal>
          <h2 className="display max-w-4xl text-[clamp(2.2rem,5vw,4.6rem)]">{title}</h2>
          {lead ? <div className="mt-5 max-w-xl text-lg leading-snug text-muted">{lead}</div> : null}
        </Reveal>
      ) : null}
      <div className={title ? "mt-12" : undefined}>{children}</div>
    </section>
  );
}

/** The black rounded panel used once on a page, for its most important moment. */
export function DarkPanel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section className="px-3 md:px-5">
      <Reveal className="dark overflow-hidden rounded-[2rem] bg-[#0d0f0e] text-[#f5f5f7]">
        <div className={cn("container-x py-16 lg:py-24", className)}>{children}</div>
      </Reveal>
    </section>
  );
}

/** Items separated by thin lines, two or three to a row. */
export function LineList({
  items,
  columns = 3,
}: {
  items: { title: string; body: ReactNode }[];
  columns?: 2 | 3;
}) {
  return (
    <ul className={cn("grid gap-x-10 gap-y-12", columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2")}>
      {items.map((item, i) => (
        <li key={item.title}>
          <Reveal delay={(i % columns) * 0.06} className="border-t border-line pt-5">
            <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
            <div className="mt-2 leading-relaxed text-muted">{item.body}</div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

/** Last thing on a page: one question, one button. */
export function ClosingCall({ title, body, action }: { title: string; body?: ReactNode; action: ReactNode }) {
  return (
    <section className="container-x flex flex-col items-center py-24 text-center md:py-36">
      <Reveal className="flex flex-col items-center">
        <h2 className="display max-w-5xl text-[clamp(2.6rem,7vw,7rem)]">{title}</h2>
        {body ? <div className="mt-6 max-w-md text-lg leading-snug text-muted">{body}</div> : null}
        <div className="mt-9">{action}</div>
      </Reveal>
    </section>
  );
}
