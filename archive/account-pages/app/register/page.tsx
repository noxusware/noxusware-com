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

type FormProblem = "fillAllFields" | "validEmail" | "passwordMin" | "passwordsMatch";

export default function RegisterPage() {
  const router = useRouter();
  const { lang } = useLanguage();
  const c = getAccountText(lang);
  const t = (key: Parameters<typeof tp>[1]) => tp(lang, key);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<FormProblem | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name || !email || !password || !confirm) {
      setError("fillAllFields");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("validEmail");
      return;
    }
    if (password.length < 6) {
      setError("passwordMin");
      return;
    }
    if (password !== confirm) {
      setError("passwordsMatch");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      sessionStorage.setItem("noxusware_auth", "1");
      sessionStorage.setItem("noxusware_user", name);
      window.dispatchEvent(new Event("noxusware-auth-change"));
      router.push("/app");
    }, 700);
  };

  return (
    <AccountFrame
      corner={<HomeLink />}
      picture={
        <div role="img" aria-label={c.cardsAlt} className="relative h-full bg-ink/5">
          <Image
            src="/leedza/cards/07.webp"
            alt=""
            width={600}
            height={800}
            className="absolute left-[8%] top-[9%] h-auto w-[min(52%,56svh)] -rotate-6 rounded-3xl shadow-xl"
          />
          <Image
            src="/leedza/cards/04.webp"
            alt=""
            width={600}
            height={800}
            priority
            className="absolute bottom-[8%] right-[8%] h-auto w-[min(56%,60svh)] rotate-3 rounded-3xl shadow-2xl"
          />
        </div>
      }
    >
      <div className="mx-auto w-full max-w-md">
        <h1 className="display text-[clamp(2.4rem,4.4vw,3.9rem)]">{c.registerTitle}</h1>
        <p className="mt-5 text-lg leading-snug text-muted">{c.registerLead}</p>

        <form onSubmit={onSubmit} className="mt-10 space-y-5">
          <Field
            id="name"
            label={t("fullName")}
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Field
            id="email"
            label={t("emailId")}
            type="email"
            dir="ltr"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            required
          />
          <Field
            id="website"
            label={t("websiteLink")}
            hint={c.optional}
            type="url"
            dir="ltr"
            autoComplete="url"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="https://yourcompany.com"
          />
          <Field
            id="password"
            label={t("password")}
            type={show ? "text" : "password"}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pe-24"
            required
          >
            <ShowButton shown={show} onToggle={() => setShow((v) => !v)} />
          </Field>
          <Field
            id="confirm"
            label={t("confirmPassword")}
            type={show ? "text" : "password"}
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />

          {error ? <FormError>{t(error)}</FormError> : null}

          <p className="text-sm leading-relaxed text-muted">{c.registerNote}</p>
          <SubmitButton busy={loading}>{loading ? c.opening : t("register")}</SubmitButton>
        </form>

        <p className="mt-8 text-sm text-muted">
          {t("alreadyHaveAccount")}{" "}
          <Link href="/login" className={cn(textLink, "inline-block py-3 -my-3")}>
            {t("logIn")}
          </Link>
        </p>
        <LeedzaNote />
      </div>
    </AccountFrame>
  );
}
