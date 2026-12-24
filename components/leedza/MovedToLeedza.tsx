"use client";

import { useEffect } from "react";
import Link from "@/components/nav/LocalLink";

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
