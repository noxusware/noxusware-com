"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/nav/QuickLink";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import GlidingNav from "@/components/nav/GlidingNav";
import Menu, { Chevron } from "@/components/nav/Menu";
import SoundButton from "@/components/nav/SoundButton";
import ThemeButton from "@/components/nav/ThemeButton";
import { useLanguage } from "@/hooks/useLanguage";
import { useSection } from "@/hooks/useSection";
import { languages, type Lang } from "@/lib/i18n";
import { localePath, splitPath } from "@/lib/locale";
import { getShellText } from "@/lib/pages/shell";
import { keepPlace, saveLang } from "@/lib/saved-lang";

const mobileLink = "flex min-h-12 w-full items-center text-start text-lg";

/** Pages that end in a contact section of their own. */
const PAGES_WITH_CONTACT = ["/", "/leedza"];

function StartButton({ href, className, onClick, children }: { href: string; className?: string; onClick?: () => void; children: React.ReactNode }) {
  const outside = href.startsWith("http");
  return (
    <Link
      href={href}
      target={outside ? "_blank" : undefined}
      rel={outside ? "noopener" : undefined}
      onClick={onClick}
      className={cn("start-button", className)}
    >
      <span>{children}</span>
      <span aria-hidden="true" className="start-arrow">
        <svg viewBox="0 0 32 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 8h10M9 4l4 4-4 4M19 8h10M25 4l4 4-4 4" />
        </svg>
      </span>
    </Link>
  );
}

export default function Navbar({
  showProductLinks = true,
  getStartedHref,
}: {
  showProductLinks?: boolean;
  getStartedHref?: string;
}) {
  const { t, content, lang, missing } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const shell = getShellText(lang);

  const { path: address } = splitPath(usePathname());
  const path = address.replace(/\/$/, "") || "/";
  /** The two languages have separate layouts, so this loads the page anew. */
  const versionIn = (code: Lang) => localePath(missing ? "/" : address, code);
  const startHref = getStartedHref ?? (PAGES_WITH_CONTACT.includes(path) ? "#contact" : "/inquiry");
  /** "page" for the page itself, "true" for a page below it (a blog post). Links to a section never count. */
  const current = (href: string): "page" | "true" | undefined =>
    href === path ? "page" : path.startsWith(`${href}/`) ? "true" : undefined;
  const productCurrent = content.nav.product.groups.some((group) =>
    group.items.some((item) => current(item.href)),
  );

  const links = showProductLinks ? content.nav.links : content.nav.companyLinks;
  const section = useSection(links.flatMap((link) => link.href.split("#")[1] ?? []).join(" "));
  const active =
    links.find((link) => current(link.href) || (section && link.href.endsWith(`#${section}`)))?.href ??
    (productCurrent ? "product" : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      menuButton.current?.focus();
      setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className="pointer-events-none sticky top-3 z-50 h-16 md:top-5"
      // Tabbing past the end of the phone menu closes it.
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div
        className={cn(
          "container-x pointer-events-auto flex h-14 items-center justify-between rounded-full border ps-3 pe-1.5 backdrop-blur-md transition-colors duration-300 md:ps-4",
          scrolled || open ? "border-line bg-surface/90" : "border-transparent bg-surface/80",
        )}
      >
        <Link href="/" className="flex min-h-11 items-center gap-2.5">
          <Image src="/logo-small.webp" alt="" width={36} height={36} className="h-9 w-9 rounded-lg object-contain" />
          <span className="text-lg font-bold tracking-tight">Noxusware</span>
        </Link>

        <GlidingNav
          active={active}
          label={shell.menu}
          className="relative hidden items-center whitespace-nowrap rounded-full bg-ink/6 min-[1120px]:flex"
        >
          <div data-nav="product">
            <Menu
              id="product-list"
              button={t("product")}
              buttonClass={cn("nav-item", active === "product" && "text-ink")}
            >
              {(close) => (
                <div className="w-72">
                  {content.nav.product.groups.map((group) => (
                    <div key={group.topic} className="not-first:mt-2 not-first:border-t not-first:border-line not-first:pt-2">
                      <div className="px-3 py-2 text-sm text-muted">{group.topic}</div>
                      {group.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          aria-current={current(item.href)}
                          onClick={close}
                          className={cn(
                            "group flex min-h-11 items-center justify-between rounded-xl px-3 py-2 font-medium transition-colors hover:bg-ink/6",
                            current(item.href) ? "text-accent" : "text-ink",
                          )}
                        >
                          {item.label}
                          <span aria-hidden="true" className="rtl:-scale-x-100">
                            <span className="block -translate-x-2 opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                              →
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </Menu>
          </div>

          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-nav={link.href}
              aria-current={current(link.href) ?? (active === link.href ? "location" : undefined)}
              className={cn("nav-item", active === link.href && "text-ink")}
            >
              {link.label}
            </Link>
          ))}
        </GlidingNav>

        <div className="hidden items-center gap-1 whitespace-nowrap min-[1120px]:flex">
          <Menu
            id="language-list"
            align="end"
            label={`${shell.language}: ${languages.find((l) => l.code === lang)?.native}`}
            button={languages.find((l) => l.code === lang)?.short}
            buttonClass="nav-item rounded-full text-ink hover:bg-ink/6"
          >
            {(close) => (
              <div className="grid w-64 grid-cols-2 gap-1">
                {languages.map((l) => (
                  <a
                    key={l.code}
                    href={versionIn(l.code)}
                    lang={l.code}
                    hrefLang={l.code}
                    aria-current={l.code === lang ? "true" : undefined}
                    onClick={(e) => {
                      keepPlace(e.currentTarget);
                      saveLang(l.code);
                      close();
                    }}
                    className={cn(
                      "flex min-h-11 items-center rounded-xl px-3 text-start text-sm font-medium transition-colors",
                      l.code === lang ? "bg-accent text-canvas" : "text-ink hover:bg-ink/6",
                    )}
                  >
                    {l.native}
                  </a>
                ))}
              </div>
            )}
          </Menu>
          <SoundButton />
          <ThemeButton label={t("theme")} />
          <StartButton href={startHref} className="ms-2">
            {t("getStarted")}
          </StartButton>
        </div>

        <SoundButton className="ms-auto me-1 min-[1120px]:hidden" />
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
          className="nav-round menu-button bg-ink/6 min-[1120px]:hidden"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-menu"
          aria-label={shell.menu}
          className="mobile-menu container-x pointer-events-auto mt-2 max-h-[calc(100svh-6rem)] overflow-y-auto rounded-3xl border border-line bg-surface px-6 py-5 shadow-2xl min-[1120px]:hidden"
          data-lenis-prevent
        >
          <div className="flex flex-col">
            <div>
              <button
                type="button"
                onClick={() => setProductOpen((v) => !v)}
                aria-expanded={productOpen}
                className="flex min-h-12 w-full items-center justify-between text-lg text-ink"
              >
                {t("product")}
                <Chevron open={productOpen} />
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

            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current(link.href) ?? (active === link.href ? "location" : undefined)}
                onClick={() => setOpen(false)}
                className={cn(mobileLink, active === link.href ? "text-accent" : "text-ink")}
              >
                {link.label}
              </Link>
            ))}
            <div className="my-2 flex items-center gap-2">
              {/* The phone's own picker is easier to use than a list of ours. */}
              <select
                value={lang}
                onChange={(e) => {
                  const code = e.target.value as Lang;
                  saveLang(code);
                  window.location.assign(versionIn(code) + window.location.search + window.location.hash);
                }}
                aria-label={shell.language}
                className="h-11 flex-1 rounded-full bg-ink/6 px-4 text-base text-ink [&>option]:bg-surface"
              >
                {languages.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.native}
                  </option>
                ))}
              </select>
              <ThemeButton label={t("theme")} />
            </div>
            <StartButton href={startHref} onClick={() => setOpen(false)} className="mt-3 h-13 justify-between text-base">
              {t("getStarted")}
            </StartButton>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
