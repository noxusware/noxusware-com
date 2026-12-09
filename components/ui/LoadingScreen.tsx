"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "fixed inset-0 z-[200] flex flex-col bg-canvas transition-opacity duration-500",
        loading ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      <div className="container-x flex h-16 items-center justify-between border-b border-line">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 animate-pulse rounded-lg bg-surface" />
          <div className="h-5 w-28 animate-pulse rounded bg-surface" />
        </div>
        <div className="hidden items-center gap-6 md:flex">
          <div className="h-4 w-14 animate-pulse rounded bg-surface" />
          <div className="h-4 w-14 animate-pulse rounded bg-surface" />
          <div className="h-4 w-14 animate-pulse rounded bg-surface" />
          <div className="h-10 w-24 animate-pulse rounded-full bg-surface" />
        </div>
      </div>

      <div className="container-x flex flex-1 flex-col justify-center py-16">
        <div className="h-4 w-40 animate-pulse rounded bg-surface" />
        <div className="mt-6 h-12 w-3/4 max-w-xl animate-pulse rounded bg-surface" />
        <div className="mt-3 h-12 w-2/3 max-w-lg animate-pulse rounded bg-surface" />
        <div className="mt-6 h-4 w-full max-w-md animate-pulse rounded bg-surface" />
        <div className="mt-8 flex gap-3">
          <div className="h-12 w-32 animate-pulse rounded-full bg-surface" />
          <div className="h-12 w-40 animate-pulse rounded-full bg-surface" />
        </div>
      </div>
    </div>
  );
}
