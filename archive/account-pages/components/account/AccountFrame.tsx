"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

/** Two halves on a computer: the page on one side, a picture on the other. Phones get the page only. */
export default function AccountFrame({
  corner,
  picture,
  children,
}: {
  /** What sits across from the logo, such as a link home. */
  corner: ReactNode;
  picture: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="grid min-h-svh bg-canvas lg:grid-cols-2">
      <div className="flex min-w-0 flex-col px-4 pb-12 pt-4 sm:px-8 lg:px-14 lg:pt-6">
        <header className="flex min-h-11 items-center justify-between gap-4">
          <Link href="/" className="flex min-h-11 items-center gap-2.5">
            <Image src="/logo.png" alt="" width={36} height={36} className="h-9 w-9 rounded-lg object-contain" />
            <span className="text-lg font-bold tracking-tight">Noxusware</span>
          </Link>
          {corner}
        </header>
        <div className="flex flex-1 flex-col justify-center py-12">{children}</div>
      </div>
      <div className="hidden p-3 ps-0 lg:block">
        <div className="sticky top-3 h-[calc(100svh-1.5rem)] overflow-hidden rounded-[2rem]">{picture}</div>
      </div>
    </main>
  );
}
