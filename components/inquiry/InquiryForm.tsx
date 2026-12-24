"use client";

import { useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import Link from "@/components/nav/LocalLink";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { useLanguage } from "@/hooks/useLanguage";
import { useText } from "@/hooks/useText";
import { track } from "@/lib/analytics";
import { topicNames, topics, type Topic } from "@/lib/pages/inquiry";
import { getWhatsappText } from "@/lib/pages/whatsapp";
import { whatsappUrl } from "@/lib/social";
import { cn } from "@/lib/utils";

const GOOGLE_SHEET_WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbwiD--XS-jSEzdUkpYKhtO-gyfEPfmgFB_qHdfoDontgso6gRYZ3DyuB9iu9830ke-k/exec";

const EMAIL = "hello@noxusware.com";

type Field = "name" | "email" | "company" | "phone" | "message";

const empty: Record<Field, string> = { name: "", email: "", company: "", phone: "", message: "" };

/** Turns full-width, Arabic, Hindi and Gujarati digits into 0-9, as those keyboards may type them. */
const plainDigits = (value: string) =>
  value
    .normalize("NFKC")
    .replace(/[\u0660-\u0669]/g, (c) => String(c.charCodeAt(0) - 0x0660))
    .replace(/[\u06f0-\u06f9]/g, (c) => String(c.charCodeAt(0) - 0x06f0))
    .replace(/[\u0966-\u096f]/g, (c) => String(c.charCodeAt(0) - 0x0966))
    .replace(/[\u0ae6-\u0aef]/g, (c) => String(c.charCodeAt(0) - 0x0ae6));

const phoneIsValid = (phone: string) => {
  const digits = phone.replace(/\D/g, "").length;
  return /^\+?[\d\s().-]+$/.test(phone) && digits >= 7 && digits <= 15;
};

const MAX_WORDS = 500;

/** Chinese and Japanese are written without spaces, so there each character counts, as in Word. */
const countWords = (value: string) =>
  value.match(
    /[\p{sc=Han}\p{sc=Hiragana}\p{sc=Katakana}]|[^\s\p{sc=Han}\p{sc=Hiragana}\p{sc=Katakana}]+/gu,
  )?.length ?? 0;

/** Sends one entry. Returns only when the sheet itself says that it is saved. */
async function save(entry: Record<string, string>) {
  // Google sometimes saves an entry but loses the answer. The id lets the sheet ignore a repeat.
  const body = JSON.stringify({ ...entry, id: crypto.randomUUID() });
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(GOOGLE_SHEET_WEB_APP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body,
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (!result.ok) throw new Error("Not saved");
      return;
    } catch (error) {
      if (attempt === 3) throw error;
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }
}

/** The fields that need fixing, in the order they appear. */
const findErrors = (v: Record<Field, string>): Field[] => {
  const wrong: Field[] = [];
  if (!v.name) wrong.push("name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) wrong.push("email");
  if (v.phone && !phoneIsValid(v.phone)) wrong.push("phone");
  if (!v.message || countWords(v.message) > MAX_WORDS) wrong.push("message");
  return wrong;
};

const subscribe = (callback: () => void) => {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
};

/** The topic named in the address, e.g. /inquiry/?topic=website. Empty in the exported HTML. */
function useTopicFromUrl() {
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => "");
  const value = new URLSearchParams(search).get("topic");
  return topics.find((topic) => topic === value);
}

const control =
  "mt-1 block w-full scroll-mt-32 rounded-none border-b border-muted/60 bg-transparent py-3 text-lg text-ink outline-none transition-[border-color,box-shadow] focus:border-accent focus:shadow-[0_1px_0_0_var(--color-accent)] aria-invalid:border-ink aria-invalid:shadow-[0_1px_0_0_var(--color-ink)]";

function FieldRow({
  id,
  label,
  error,
  children,
}: {
  id: Field;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-2 text-sm font-semibold">
          <span
            aria-hidden="true"
            className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ink text-xs text-canvas"
          >
            !
          </span>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function InquiryForm() {
  const { lang } = useLanguage();
  const label = useText("words");
  const text = useText("inquiry");
  const topicFromUrl = useTopicFromUrl();

  const [picked, setPicked] = useState<Topic>();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Field[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "failed" | "sent">("idle");

  const topic = picked ?? topicFromUrl;
  const isJob = topic === "job-developer" || topic === "job-sales";

  const words = countWords(values.message);

  /** The same message, ready to send in WhatsApp. Cut short, as very long links do not open. */
  const whatsapp = whatsappUrl(
    [
      topic ? text.about.replace("{topic}", text.topic[topic]) : getWhatsappText(lang).message,
      values.message.trim().slice(0, 1200),
    ]
      .filter(Boolean)
      .join("\n\n"),
  );

  /** What every text field shares. */
  const bind = (id: Field) => ({
    id,
    name: id,
    value: values[id],
    onChange: (e: { target: { value: string } }) => {
      const value = e.target.value;
      setValues((v) => ({ ...v, [id]: value }));
      setErrors((list) => list.filter((field) => field !== id));
    },
    "aria-invalid": errors.includes(id),
    "aria-describedby": errors.includes(id) ? `${id}-error` : undefined,
  });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const name = values.name.trim();
    const email = values.email.trim();
    const company = values.company.trim();
    const phone = plainDigits(values.phone).trim();
    const typed = values.message.trim();

    const wrong = findErrors({ name, email, company, phone, message: typed });
    // The error text must be on the page before focus moves, so screen readers read it with the field.
    flushSync(() => setErrors(wrong));
    if (wrong.length) {
      document.getElementById(wrong[0])?.focus();
      return;
    }

    // The sheet has no topic column, so the topic goes in the message, always in English.
    const message = topic ? `Topic: ${topicNames[topic]}\n\n${typed}` : typed;

    setStatus("sending");
    try {
      await save({ name, email, company, phone, message });
    } catch {
      setStatus("failed");
      return;
    }
    track("form_sent");
    flushSync(() => setStatus("sent"));
    document.getElementById("sent-title")?.focus();
  };

  const startAgain = () => {
    flushSync(() => {
      setValues((v) => ({ ...v, message: "" }));
      setStatus("idle");
    });
    document.getElementById("message")?.focus();
  };

  if (status === "sent") {
    return (
      <div className="border-t border-line pt-8">
        <h2
          id="sent-title"
          tabIndex={-1}
          className="display scroll-mt-32 text-[clamp(2.6rem,6vw,5rem)] outline-none"
        >
          {label.thankYou}
        </h2>
        <p className="mt-6 max-w-lg text-lg leading-snug text-muted">
          {text.sent}{" "}
          <bdi className="font-semibold text-ink [overflow-wrap:anywhere]">{values.email.trim()}</bdi>
        </p>
        <button
          type="button"
          onClick={startAgain}
          className="mt-9 inline-flex min-h-13 items-center rounded-full border border-line bg-surface px-7 py-3 font-semibold"
        >
          {label.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-10">
      <fieldset className="min-w-0">
        <legend className="text-2xl font-semibold tracking-tight">{text.topicLabel}</legend>
        <div className="mt-5 flex flex-wrap gap-2">
          {topics.map((option) => (
            <label
              key={option}
              className={cn(
                "relative inline-flex min-h-11 items-center rounded-full border px-5 py-2 font-medium transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent",
                topic === option ? "border-ink bg-ink text-canvas" : "border-line bg-surface text-ink hover:border-muted",
              )}
            >
              <input
                type="radio"
                name="topic"
                value={option}
                checked={topic === option}
                onChange={() => setPicked(option)}
                className="sr-only"
              />
              {text.topic[option]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
        <FieldRow id="name" label={label.name} error={errors.includes("name") ? text.errName : undefined}>
          <input {...bind("name")} type="text" autoComplete="name" required className={control} />
        </FieldRow>
        <FieldRow
          id="email"
          label={label.email}
          error={errors.includes("email") ? label.validEmail : undefined}
        >
          <input
            {...bind("email")}
            type="email"
            autoComplete="email"
            required
            dir="ltr"
            className={cn(control, "rtl:text-right")}
          />
        </FieldRow>
        <FieldRow id="company" label={label.companyOptional}>
          <input {...bind("company")} type="text" autoComplete="organization" className={control} />
        </FieldRow>
        <FieldRow
          id="phone"
          label={label.phoneOptional}
          error={errors.includes("phone") ? text.errPhone : undefined}
        >
          <input
            {...bind("phone")}
            type="tel"
            autoComplete="tel"
            dir="ltr"
            className={cn(control, "rtl:text-right")}
          />
        </FieldRow>
      </div>

      <FieldRow id="message" label={text.message} error={errors.includes("message") ? (values.message.trim() ? text.errLong : text.errMessage) : undefined}>
        {isJob ? <p className="mt-1 text-muted">{text.jobNote}</p> : null}
        <textarea
          {...bind("message")}
          aria-describedby={errors.includes("message") ? "message-error message-count" : "message-count"}
          required
          rows={5}
          data-lenis-prevent
          className={cn(control, "field-sizing-content min-h-40 resize-y leading-relaxed")}
        />
        <p id="message-count" className={cn("mt-2 text-sm", words > MAX_WORDS ? "font-semibold" : "text-muted")}>
          <bdi>
            {words} / {MAX_WORDS}
          </bdi>{" "}
          {text.words}
        </p>
      </FieldRow>

      <div>
        {/* Always on the page, so a failure is announced when its text appears. */}
        <div role="alert">
          {status === "failed" ? (
            <p className="mb-7 border-s-2 border-ink ps-4 leading-relaxed">
              {text.failed}{" "}
              <a href={`mailto:${EMAIL}`} className="font-semibold underline underline-offset-4">
                <bdi>{EMAIL}</bdi>
              </a>
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex min-h-13 items-center gap-2 rounded-full bg-ink px-7 py-3 font-semibold text-canvas transition-transform hover:-translate-y-0.5 disabled:opacity-60"
          >
            {status === "sending" ? label.sending : text.send}{" "}
            <span aria-hidden="true" className="rtl:-scale-x-100">
              →
            </span>
          </button>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-13 items-center gap-2.5 rounded-full border border-line bg-surface px-6 py-3 font-semibold transition-transform hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="size-5" /> {text.instead}
          </a>
          <Link
            href="/privacy"
            className="inline-flex min-h-11 items-center text-muted underline underline-offset-4 hover:text-ink"
          >
            {text.privacy}
          </Link>
        </div>
      </div>
    </form>
  );
}
