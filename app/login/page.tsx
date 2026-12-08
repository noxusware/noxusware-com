"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

const DEMO_EMAIL = "demo@noxusware.com";
const DEMO_PASSWORD = "noxusware123";
const ERROR_MESSAGE = "The user cannot enter wrong credentials.";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError(ERROR_MESSAGE);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
        localStorage.setItem("noxusware_auth", "1");
        router.push("/app");
      } else {
        setError(ERROR_MESSAGE);
        setLoading(false);
      }
    }, 700);
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-canvas px-4 py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,92,26,0.15),transparent_45%),radial-gradient(circle_at_50%_100%,rgba(124,77,255,0.12),transparent_45%)]"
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
          <h1 className="text-3xl font-semibold tracking-tight">Welcome back</h1>
          <p className="mt-2 text-sm text-muted">
            Log in to your NoxusWare workspace.
          </p>

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                Email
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
                Password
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
                  {show ? "HIDE" : "SHOW"}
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
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent font-semibold text-canvas shadow-[0_12px_40px_rgba(255,92,26,0.3)] transition-transform hover:-translate-y-0.5 disabled:opacity-70"
            >
              {loading ? "Logging in…" : "Log in"}
            </button>
          </form>

          <div className="mt-6 rounded-lg border border-line bg-canvas/60 px-4 py-3 text-xs text-muted">
            Demo credentials:
            <br />
            <span className="font-mono text-ink">{DEMO_EMAIL}</span> /{" "}
            <span className="font-mono text-ink">{DEMO_PASSWORD}</span>
          </div>

          <div className="mt-6 text-center text-sm text-muted">
            New to NoxusWare?{" "}
            <Link href="/register" className="text-accent hover:text-ink">
              Register now
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          <Link href="/" className="text-accent hover:text-ink">
            ← Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}
