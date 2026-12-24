"use client";

import Link from "@/components/nav/QuickLink";
import Image from "next/image";
import Year from "@/components/ui/Year";
import { useLanguage } from "@/hooks/useLanguage";
import { useText } from "@/hooks/useText";
import { GA_ID, saveChoice } from "@/lib/analytics";
import { getWhatsappText } from "@/lib/pages/whatsapp";
import { socialLinks, whatsappUrl } from "@/lib/social";

const EMAIL = "hello@noxusware.com";

/** Always black. On the Leedza page the black hand-off to leedza.com continues straight from it. */
export default function Footer() {
  const { content, lang } = useLanguage();
  const { nav, footer } = content;
  const c = useText("shell");

  const columns = [
    { title: "Leedza", links: nav.links },
    {
      title: c.services,
      links: nav.product.groups
        .flatMap((group) => group.items)
        .filter((item) => item.href !== "/leedza"),
    },
    {
      title: c.company,
      links: [
        ...nav.companyLinks,
        { label: c.contact, href: "/inquiry" },
        { label: c.terms, href: "/terms" },
        { label: c.privacy, href: "/privacy" },
      ],
    },
  ];

  return (
    <footer className="dark relative z-10 bg-[#0a0b0b] text-ink">
      <div className="container-x pb-10 pt-20 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_2fr] lg:gap-20">
          <div className="min-w-0">
            <Link href="/" className="inline-flex min-h-11 items-center gap-2.5">
              <Image
                src="/logo-small.webp"
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg object-contain"
              />
              <span className="text-lg font-bold tracking-tight">Noxusware</span>
            </Link>
            <p className="mt-5 max-w-sm text-lg leading-snug text-muted">{footer.tagline}</p>
            <a
              href={`mailto:${EMAIL}`}
              dir="ltr"
              className="mt-8 inline-flex min-h-11 items-center text-xl font-medium tracking-tight transition-colors hover:text-accent sm:text-2xl"
            >
              {EMAIL}
            </a>
            <address dir="ltr" className="mt-3 not-italic leading-relaxed text-muted rtl:text-right">
              Shree Maa Coop, Viman Nagar,
              <br />
              Pune, Maharashtra 411014
            </address>
            <ul className="mt-6 flex flex-wrap gap-x-6">
              {[{ label: "WhatsApp", href: whatsappUrl(getWhatsappText(lang).message) }, ...socialLinks].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex min-h-11 items-center gap-1.5 font-medium transition-colors hover:text-accent"
                  >
                    {link.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title} className="min-w-0">
                <h2 className="font-semibold">{column.title}</h2>
                <ul className="mt-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-11 items-center py-1.5 leading-snug text-muted transition-colors hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* textLength keeps the name exactly as wide as the footer in every font and on every screen. */}
        <svg
          viewBox="0 0 1000 156"
          aria-hidden="true"
          className="mt-16 block h-auto w-full select-none md:mt-24"
          style={{ direction: "ltr" }}
        >
          <text
            x="0"
            y="148"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fontSize="196"
            fontWeight="600"
            fill="currentColor"
          >
            Noxusware
          </text>
        </svg>

        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            © <Year /> Noxusware. {c.rights}
          </span>
          {GA_ID ? <CookieSettings /> : null}
          <span>{c.builtFor}</span>
        </div>
      </div>
    </footer>
  );
}

/** Asks the question about visitor statistics again. */
function CookieSettings() {
  const { settings } = useText("consent");
  return (
    <button
      type="button"
      onClick={() => saveChoice("ask")}
      className="min-h-11 text-start underline-offset-4 hover:text-ink hover:underline"
    >
      {settings}
    </button>
  );
}
