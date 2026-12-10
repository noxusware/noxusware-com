"use client";

import Link from "next/link";
import Image from "next/image";
import Year from "@/components/ui/Year";
import { useLanguage } from "@/hooks/useLanguage";

export default function Footer() {
  const { content } = useLanguage();
  const { footer } = content;

  return (
    <footer className="border-t border-line bg-canvas">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/logo.png"
                alt="NoxusWare"
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg object-contain"
              />
              <span className="text-lg font-bold tracking-tight">NoxusWare</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted">{footer.tagline}</p>
          </div>
          {footer.columns.map((column) => (
            <div key={column.title}>
              <h4 className="text-sm font-semibold text-ink">{column.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© <Year /> NoxusWare. All rights reserved.</span>
          <span className="font-mono">Built for modern businesses</span>
        </div>
      </div>
    </footer>
  );
}
