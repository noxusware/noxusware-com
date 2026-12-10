"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/hooks/useLanguage";
import { tp } from "@/lib/pages-i18n";

const DEMO_EMAIL = process.env.NEXT_PUBLIC_DEMO_EMAIL ?? "";
const DEMO_PASSWORD = process.env.NEXT_PUBLIC_DEMO_PASSWORD ?? "";

export default function LoginPage() {
  const router = useRouter();
  const { lang } = useLanguage();
  const t = (key: Parameters<typeof tp>[1]) => tp(lang, key);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError(t("fillAllFields"));
      return;
    }

    setLoading(true);
    setTimeout(() => {
      if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
        sessionStorage.setItem("noxusware_auth", "1");
        router.push("/");
      } else {
        setError(t("wrongCredentials"));
        setLoading(false);
      }
    }, 700);
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-canvas px-4 py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(128,128,128,0.15),transparent_45%),radial-gradient(circle_at_50%_100%,rgba(128,128,128,0.12),transparent_45%)]"
      />
      <div className="relative w-full max-w-md">
        <Link href="/" className="mb-8 flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="NoxusWare"
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg object-contain"
          />
          <span className="text-lg font-bold tracking-tight">NoxusWare</span>
        </Link>

        <div className="glow rounded-2xl border border-line bg-surface/80 p-8 backdrop-blur">
          <h1 className="text-3xl font-semibold tracking-tight">{t("welcomeBack")}</h1>
          <p className="mt-2 text-sm text-muted">{t("loginSub")}</p>

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                {t("emailId")}
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="h-12 w-full rounded-xl border border-line bg-canvas px-4 text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium">
                {t("password")}
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={show ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-12 w-full rounded-xl border border-line bg-canvas px-4 pr-12 text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted hover:text-ink"
                >
                  {show ? t("hide") : t("show")}
                </button>
              </div>
            </div>

            {error ? (
              <p className="rounded-lg border border-accent/30 bg-accent/10 px-3 py-2 text-sm text-accent">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent font-semibold text-canvas shadow-[0_12px_40px_rgba(0,0,0,0.28)] transition-transform hover:-translate-y-0.5 disabled:opacity-70"
            >
              {loading ? t("loggingIn") : t("logIn")}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-muted">
            {t("newToNoxusware")}{" "}
            <Link href="/register" className="text-accent hover:text-ink">
              {t("registerNow")}
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          <Link href="/" className="text-accent hover:text-ink">
            ← {t("backToHome")}
          </Link>
        </p>
      </div>
    </main>
  );
}
