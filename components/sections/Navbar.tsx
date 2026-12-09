"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { useLanguage } from "@/hooks/useLanguage";
import { languages, type Lang } from "@/lib/i18n";

export default function Navbar({
  showProductLinks = true,
}: {
  showProductLinks?: boolean;
}) {
  const loggedIn = useAuth();
  const { t, content, lang, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(() =>
    typeof window !== "undefined" &&
    localStorage.getItem("noxusware_theme") === "light"
      ? "light"
      : "dark",
  );

  const logout = () => {
    sessionStorage.removeItem("noxusware_auth");
    window.dispatchEvent(new Event("noxusware-auth-change"));
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("noxusware_theme", next);
    document.documentElement.classList.toggle("light", next === "light");
  };

  const themeToggle = (
    <button
      type="button"
      role="switch"
      aria-checked={theme === "light"}
      aria-label={t("theme")}
      onClick={toggleTheme}
      suppressHydrationWarning
      className="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border border-line bg-surface transition-colors"
    >
      <span
        className={cn(
          "inline-block h-4 w-4 rounded-full bg-accent transition-transform duration-300",
          theme === "light" ? "translate-x-6" : "translate-x-1",
        )}
      />
    </button>
  );

  const languageSelect = (
    <select
      value={lang}
      onChange={(e) => setLang(e.target.value as Lang)}
      aria-label="Language"
      className="h-9 rounded-lg border border-line bg-surface px-2 text-xs text-ink outline-none transition-colors focus:border-accent"
    >
      {languages.map((l) => (
        <option key={l.code} value={l.code}>
          {l.native}
        </option>
      ))}
    </select>
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled
          ? "border-line bg-canvas/90 backdrop-blur-md"
          : "border-transparent bg-canvas",
      )}
    >
      <div className="container-x flex h-16 items-center justify-between md:h-18">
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

        <nav className="hidden items-center gap-7 md:flex">
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1 text-sm text-muted transition-colors hover:text-ink"
            >
              {t("product")}
              <span aria-hidden="true" className="text-xs">
                ▾
              </span>
            </button>
            <div className="invisible absolute left-0 top-full pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="w-64 rounded-xl border border-line bg-surface p-3 shadow-2xl">
                {content.nav.product.groups.map((group) => (
                  <div key={group.topic}>
                    <div className="px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                      {group.topic}
                    </div>
                    {group.items.map((item) =>
                      item.href.startsWith("/") ? (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="block rounded-lg px-3 py-2 text-sm text-ink transition-colors hover:bg-white/5"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <a
                          key={item.label}
                          href={item.href}
                          className="block rounded-lg px-3 py-2 text-sm text-ink transition-colors hover:bg-white/5"
                        >
                          {item.label}
                        </a>
                      ),
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {(showProductLinks ? content.nav.links : content.nav.companyLinks).map(
            (link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          {languageSelect}
          {themeToggle}
          {loggedIn ? (
            <button
              type="button"
              onClick={logout}
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              {t("logout")}
            </button>
          ) : (
            <Link href="/login" className="text-sm text-muted transition-colors hover:text-ink">
              {t("login")}
            </Link>
          )}
          <a
            href="#contact"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-canvas transition-transform hover:-translate-y-0.5"
          >
            {t("getStarted")} <span aria-hidden="true">→</span>
          </a>
        </div>

        <button
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => {
            setOpen((v) => !v);
            setProductOpen(false);
          }}
          className="grid h-10 w-10 place-items-center rounded-lg border border-line text-ink md:hidden"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-line bg-canvas px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <div>
              <button
                type="button"
                onClick={() => setProductOpen((v) => !v)}
                aria-expanded={productOpen}
                className="flex w-full items-center justify-between px-1 py-1 font-mono text-[11px] uppercase tracking-wider text-muted"
              >
                {t("product")}
                <span
                  aria-hidden="true"
                  className={cn(
                    "text-xs transition-transform duration-200",
                    productOpen && "rotate-180",
                  )}
                >
                  ▾
                </span>
              </button>
              {productOpen ? (
                <div>
                  {content.nav.product.groups.map((group) => (
                    <div key={group.topic} className="mt-2">
                      <div className="px-1 text-xs uppercase tracking-wider text-muted/70">
                        {group.topic}
                      </div>
                      {group.items.map((item) =>
                        item.href.startsWith("/") ? (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="block rounded-lg px-1 py-2 text-base text-ink hover:bg-white/5"
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <a
                            key={item.label}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="block rounded-lg px-1 py-2 text-base text-ink hover:bg-white/5"
                          >
                            {item.label}
                          </a>
                        ),
                      )}
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            {(showProductLinks ? content.nav.links : content.nav.companyLinks).map(
              (link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-1 text-base text-muted hover:text-ink"
                >
                  {link.label}
                </Link>
              ),
            )}
            <div className="flex items-center gap-3">
              {languageSelect}
              {themeToggle}
            </div>
            {loggedIn ? (
              <button
                type="button"
                onClick={logout}
                className="py-1 text-left text-base text-muted hover:text-ink"
              >
                {t("logout")}
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="py-1 text-base text-muted hover:text-ink"
              >
                {t("login")}
              </Link>
            )}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-full bg-accent font-semibold text-canvas"
            >
              {t("getStarted")}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
