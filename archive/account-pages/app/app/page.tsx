"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AccountFrame from "@/components/account/AccountFrame";
import { useAuth } from "@/hooks/useAuth";
import { useLanguage } from "@/hooks/useLanguage";
import { LEEDZA_URL } from "@/lib/leedza";
import { getAccountText } from "@/lib/pages/account";

const rowClass = "group flex items-center justify-between gap-6 border-t border-line py-6";

function Row({ title, body }: { title: string; body: string }) {
  return (
    <>
      <span className="min-w-0">
        <span className="block text-xl font-semibold tracking-tight md:text-2xl">{title}</span>
        <span className="mt-1 block leading-snug text-muted">{body}</span>
      </span>
      <span aria-hidden="true" className="text-2xl rtl:-scale-x-100">
        <span className="block transition-transform group-hover:translate-x-1">→</span>
      </span>
    </>
  );
}

export default function AppPage() {
  const router = useRouter();
  const loggedIn = useAuth();
  const { lang } = useLanguage();
  const c = getAccountText(lang);

  useEffect(() => {
    if (sessionStorage.getItem("noxusware_auth") !== "1") router.replace("/login");
  }, [router]);

  const logout = () => {
    sessionStorage.removeItem("noxusware_auth");
    window.dispatchEvent(new Event("noxusware-auth-change"));
    router.push("/");
  };

  // Visitors who are not logged in are on their way to /login.
  if (!loggedIn) return <main className="min-h-svh bg-canvas" />;

  return (
    <AccountFrame
      corner={
        <button
          type="button"
          onClick={logout}
          className="min-h-11 rounded-full border border-line bg-surface px-5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
        >
          {c.logOut}
        </button>
      }
      picture={
        <Image
          src="/leedza/photos/backpack.webp"
          alt=""
          width={840}
          height={1120}
          priority
          className="h-full w-full object-cover"
        />
      }
    >
      <div className="mx-auto w-full max-w-xl">
        <h1 className="display text-[clamp(2.6rem,5vw,4.6rem)]">{c.homeTitle}</h1>
        <p className="mt-5 text-lg leading-snug text-muted">{c.homeLead}</p>
        <ul className="mt-10 border-b border-line">
          <li>
            <a href={LEEDZA_URL} target="_blank" rel="noopener" className={rowClass}>
              <Row title={c.openLeedza} body={c.openLeedzaBody} />
            </a>
          </li>
          <li>
            <Link href="/leedza" className={rowClass}>
              <Row title={c.howLeedza} body={c.howLeedzaBody} />
            </Link>
          </li>
          <li>
            <Link href="/inquiry?topic=website" className={rowClass}>
              <Row title={c.website} body={c.websiteBody} />
            </Link>
          </li>
          <li>
            <Link href="/inquiry" className={rowClass}>
              <Row title={c.contact} body={c.contactBody} />
            </Link>
          </li>
        </ul>
      </div>
    </AccountFrame>
  );
}
