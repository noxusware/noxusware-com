"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function MovedToLeedza() {
  useEffect(() => {
    window.location.replace(`/leedza/${window.location.search}${window.location.hash}`);
  }, []);
  return (
    <main className="grid min-h-screen place-items-center">
      <Link href="/leedza" className="text-lg font-semibold underline underline-offset-4">
        Leedza
      </Link>
    </main>
  );
}
