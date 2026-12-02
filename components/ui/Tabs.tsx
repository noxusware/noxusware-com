"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

type TabItem = {
  id: string;
  label: string;
  content: React.ReactNode;
};

export default function Tabs({ items }: { items: TabItem[] }) {
  const [active, setActive] = useState(0);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowRight" && e.key !== "ArrowUp" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? (active + 1) % items.length
        : (active - 1 + items.length) % items.length;
    setActive(next);
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="How NoxusWare works"
        onKeyDown={onKeyDown}
        className="grid gap-2 border-b border-line sm:grid-cols-2 lg:grid-cols-4"
      >
        {items.map((item, i) => (
          <button
            key={item.id}
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={active === i}
            aria-controls={`panel-${item.id}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "flex items-center gap-3 border-b-2 px-3 py-4 text-left transition-colors",
              active === i
                ? "border-accent text-ink"
                : "border-transparent text-muted hover:text-ink",
            )}
          >
            <span className="font-mono text-xs text-accent">{item.id}</span>
            <span className="text-sm font-semibold">{item.label}</span>
          </button>
        ))}
      </div>
      <div className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={items[active].id}
            role="tabpanel"
            id={`panel-${items[active].id}`}
            aria-labelledby={`tab-${items[active].id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {items[active].content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
