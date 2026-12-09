"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function AppPage() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("noxusware_auth") !== "1") {
      router.replace("/login");
    }
  }, [router]);

  const logout = () => {
    sessionStorage.removeItem("noxusware_auth");
    router.push("/");
  };

  return (
    <main className="min-h-screen bg-canvas">
      <header className="border-b border-line">
        <div className="container-x flex h-16 items-center justify-between">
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
          <button
            type="button"
            onClick={logout}
            className="rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:bg-white/5 hover:text-ink"
          >
            Log out
          </button>
        </div>
      </header>

      <div className="container-x py-20">
        <span className="section-label">Dashboard</span>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
          Welcome to your workspace
        </h1>
        <p className="mt-4 max-w-xl text-muted">
          You are logged in. This is a demo dashboard — connect a real backend
          (Supabase, Firebase, or your own API) to make authentication fully
          functional.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {["Strategy", "Campaigns", "Analytics", "Budget", "KPIs", "Settings"].map(
            (item) => (
              <div
                key={item}
                className="glow rounded-2xl border border-line bg-surface p-6"
              >
                <span className="font-mono text-xs text-accent">MODULE</span>
                <h3 className="mt-10 text-xl font-semibold">{item}</h3>
              </div>
            ),
          )}
        </div>
      </div>
    </main>
  );
}
