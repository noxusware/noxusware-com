"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { useLanguage } from "@/hooks/useLanguage";
import { languages, type Lang } from "@/lib/i18n";
import { getShellText } from "@/lib/pages/shell";

const THEME_EVENT = "noxusware-theme-change";

const readTheme = () =>
  localStorage.getItem("noxusware_theme") === "dark" ? "dark" : "light";

const subscribeTheme = (callback: () => void) => {
  window.addEventListener(THEME_EVENT, callback);
  return () => window.removeEventListener(THEME_EVENT, callback);
};

const navLink =
  "inline-flex min-h-11 items-center text-sm transition-colors hover:text-ink";
const mobileLink = "flex min-h-12 w-full items-center text-start text-lg";
const navCurrent = "text-ink underline decoration-accent decoration-2 underline-offset-8";

/** Pages that end in a contact section of their own. */
const PAGES_WITH_CONTACT = ["/", "/leedza"];

export default function Navbar({
  showProductLinks = true,
  getStartedHref,
}: {
  showProductLinks?: boolean;
  getStartedHref?: string;
}) {
  const loggedIn = useAuth();
  const { t, content, lang, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  /** The product list on wide screens. A mouse passing over opens it, a click keeps it open. */
  const [dropdown, setDropdown] = useState<"closed" | "hover" | "kept">("closed");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const shell = getShellText(lang);

  const path = usePathname().replace(/\/$/, "") || "/";
  const startHref = getStartedHref ?? (PAGES_WITH_CONTACT.includes(path) ? "#contact" : "/inquiry");
  const startsOutside = startHref.startsWith("http");
  /** "page" for the page itself, "true" for a page below it (a blog post). Links to a section never count. */
  const current = (href: string): "page" | "true" | undefined =>
    href === path ? "page" : path.startsWith(`${href}/`) ? "true" : undefined;
  const productCurrent = content.nav.product.groups.some((group) =>
    group.items.some((item) => current(item.href)),
  );
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "light");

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

  useEffect(() => {
    if (!open && dropdown === "closed") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (open) menuButton.current?.focus();
      else if (dropdownRef.current?.contains(document.activeElement)) dropdownButton.current?.focus();
      setOpen(false);
      setDropdown("closed");
    };
    const onPointer = (e: PointerEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setDropdown("closed");
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open, dropdown]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    localStorage.setItem("noxusware_theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  const themeToggle = (
    <button
      type="button"
      aria-label={t("theme")}
      onClick={toggleTheme}
      className="grid h-11 w-11 place-items-center rounded-lg text-ink transition-colors hover:text-accent"
    >
      {theme === "dark" ? (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      ) : (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      )}
    </button>
  );

  const languageSelect = (
    <select
      value={lang}
      onChange={(e) => setLang(e.target.value as Lang)}
      aria-label={shell.language}
      className="h-11 rounded-lg bg-transparent px-2 text-sm text-ink [&>option]:bg-surface"
    >
      {languages.map((l) => (
        <option key={l.code} value={l.code}>
          {l.short}
        </option>
      ))}
    </select>
  );

  return (
    <header className="pointer-events-none sticky top-3 z-50 h-16 md:top-5">
      <div
        className={cn(
          "container-x pointer-events-auto flex h-14 items-center justify-between rounded-2xl border px-3 backdrop-blur-md transition-colors duration-300 md:px-4",
          scrolled || open ? "border-line bg-surface/90" : "border-transparent bg-surface/80",
        )}
      >
        <Link href="/" className="flex min-h-11 items-center gap-2.5">
          <Image
            src="/logo.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg object-contain"
          />
          <span className="text-lg font-bold tracking-tight">Noxusware</span>
        </Link>

        <nav className="hidden items-center gap-5 whitespace-nowrap min-[1120px]:flex xl:gap-7">
          <div
            ref={dropdownRef}
            className="relative"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setDropdown((d) => (d === "closed" ? "hover" : d));
            }}
            onPointerLeave={() => setDropdown((d) => (d === "hover" ? "closed" : d))}
            onBlur={(e) => {
              if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setDropdown("closed");
            }}
          >
            <button
              ref={dropdownButton}
              type="button"
              aria-expanded={dropdown !== "closed"}
              aria-controls="product-list"
              onClick={() => setDropdown((d) => (d === "kept" ? "closed" : "kept"))}
              className={cn(navLink, productCurrent ? navCurrent : "text-muted")}
            >
              {t("product")}
              <span
                aria-hidden="true"
                className={cn("ms-1 text-xs transition-transform", dropdown !== "closed" && "rotate-180")}
              >
                ▾
              </span>
            </button>
            <div
              id="product-list"
              className={cn(
                "absolute start-0 top-full pt-2 transition-all duration-200",
                dropdown === "closed" && "invisible opacity-0",
              )}
            >
              <div className="w-72 rounded-2xl border border-line bg-surface p-3 shadow-2xl">
                {content.nav.product.groups.map((group) => (
                  <div key={group.topic} className="not-first:mt-2 not-first:border-t not-first:border-line not-first:pt-2">
                    <div className="px-3 py-2 text-sm text-muted">{group.topic}</div>
                    {group.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={current(item.href)}
                        onClick={() => setDropdown("closed")}
                        className={cn(
                          "flex min-h-11 items-center rounded-lg px-3 py-2 font-medium transition-colors hover:bg-ink/5",
                          current(item.href) ? "text-accent" : "text-ink",
                        )}
                      >
                        {item.label}
                      </Link>
                    ))}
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
                aria-current={current(link.href)}
                className={cn(navLink, current(link.href) ? navCurrent : "text-muted")}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-4 whitespace-nowrap min-[1120px]:flex xl:gap-5">
          {languageSelect}
          {themeToggle}
          {loggedIn ? (
            <button
              type="button"
              onClick={logout}
              className={cn(navLink, "text-muted")}
            >
              {t("logout")}
            </button>
          ) : (
            <Link href="/login" className={cn(navLink, "text-muted")}>
              {t("login")}
            </Link>
          )}
          <Link
            href={startHref}
            target={startsOutside ? "_blank" : undefined}
            rel={startsOutside ? "noopener" : undefined}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-canvas transition-transform hover:-translate-y-0.5"
          >
            {t("getStarted")} <span aria-hidden="true" className="rtl:-scale-x-100">→</span>
          </Link>
        </div>

        <button
          ref={menuButton}
          type="button"
          aria-label={shell.menu}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => {
            setOpen((v) => !v);
            setProductOpen(false);
          }}
          className="grid h-11 w-11 place-items-center rounded-lg border border-line text-ink min-[1120px]:hidden"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open ? (
        <nav id="mobile-menu" className="container-x pointer-events-auto mt-2 max-h-[calc(100svh-6rem)] overflow-y-auto rounded-2xl border border-line bg-surface px-6 py-5 shadow-2xl min-[1120px]:hidden" data-lenis-prevent>
          <div className="flex flex-col">
            <div>
              <button
                type="button"
                onClick={() => setProductOpen((v) => !v)}
                aria-expanded={productOpen}
                className="flex min-h-12 w-full items-center justify-between text-lg text-ink"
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
                <div className="mb-3 border-s border-line ps-4">
                  {content.nav.product.groups.map((group) => (
                    <div key={group.topic} className="not-first:mt-3">
                      <div className="text-sm text-muted">{group.topic}</div>
                      {group.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          aria-current={current(item.href)}
                          onClick={() => setOpen(false)}
                          className={cn(mobileLink, current(item.href) ? "text-accent" : "text-ink")}
                        >
                          {item.label}
                        </Link>
                      ))}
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
                  aria-current={current(link.href)}
                  onClick={() => setOpen(false)}
                  className={cn(mobileLink, current(link.href) ? "text-accent" : "text-ink")}
                >
                  {link.label}
                </Link>
              ),
            )}
            <div className="-ms-2 my-2 flex items-center gap-3">
              {languageSelect}
              {themeToggle}
            </div>
            {loggedIn ? (
              <button
                type="button"
                onClick={logout}
                className={mobileLink}
              >
                {t("logout")}
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className={mobileLink}
              >
                {t("login")}
              </Link>
            )}
            <Link
              href={startHref}
              target={startsOutside ? "_blank" : undefined}
              rel={startsOutside ? "noopener" : undefined}
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex h-13 items-center justify-center rounded-full bg-ink font-semibold text-canvas"
            >
              {t("getStarted")}
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
