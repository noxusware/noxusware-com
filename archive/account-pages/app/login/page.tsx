"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AccountFrame from "@/components/account/AccountFrame";
import {
  Field,
  FormError,
  HomeLink,
  LeedzaNote,
  ShowButton,
  SubmitButton,
  textLink,
} from "@/components/account/form";
import { useLanguage } from "@/hooks/useLanguage";
import { getAccountText } from "@/lib/pages/account";
import { tp } from "@/lib/pages-i18n";
import { cn } from "@/lib/utils";

const DEMO_EMAIL = process.env.NEXT_PUBLIC_DEMO_EMAIL ?? "";
const DEMO_PASSWORD = process.env.NEXT_PUBLIC_DEMO_PASSWORD ?? "";

export default function LoginPage() {
  const router = useRouter();
  const { lang } = useLanguage();
  const c = getAccountText(lang);
  const t = (key: Parameters<typeof tp>[1]) => tp(lang, key);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<"empty" | "wrong" | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("empty");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
        sessionStorage.setItem("noxusware_auth", "1");
        window.dispatchEvent(new Event("noxusware-auth-change"));
        router.push("/app");
      } else {
        setError("wrong");
        setLoading(false);
      }
    }, 700);
  };

  return (
    <AccountFrame
      corner={<HomeLink />}
      picture={
        <Image
          src="/leedza/photos/laptop.webp"
          alt={c.photoAlt}
          width={840}
          height={1120}
          priority
          className="h-full w-full object-cover"
        />
      }
    >
      <div className="mx-auto w-full max-w-md">
        <h1 className="display text-[clamp(2.6rem,5vw,4.4rem)]">{c.loginTitle}</h1>
        <p className="mt-5 text-lg leading-snug text-muted">{c.loginLead}</p>

        <form onSubmit={onSubmit} className="mt-10 space-y-5">
          <Field
            id="email"
            label={t("emailId")}
            type="email"
            dir="ltr"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
          />
          <Field
            id="password"
            label={t("password")}
            type={show ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pe-24"
          >
            <ShowButton shown={show} onToggle={() => setShow((v) => !v)} />
          </Field>

          {error ? <FormError>{error === "empty" ? t("fillAllFields") : c.wrongDetails}</FormError> : null}

          <SubmitButton busy={loading}>{loading ? t("loggingIn") : t("logIn")}</SubmitButton>
        </form>

        <p className="mt-8 text-sm text-muted">
          {t("newToNoxusware")}{" "}
          <Link href="/register" className={cn(textLink, "inline-block py-3 -my-3")}>
            {t("registerNow")}
          </Link>
        </p>
        <LeedzaNote />
      </div>
    </AccountFrame>
  );
}
