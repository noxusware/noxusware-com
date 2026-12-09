"use client";

import { useState } from "react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { useLanguage } from "@/hooks/useLanguage";
import { tp } from "@/lib/pages-i18n";

const GOOGLE_SHEET_WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbwiD--XS-jSEzdUkpYKhtO-gyfEPfmgFB_qHdfoDontgso6gRYZ3DyuB9iu9830ke-k/exec";

export default function InquiryPage() {
  const { lang } = useLanguage();
  const t = (key: Parameters<typeof tp>[1]) => tp(lang, key);

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !message) {
      setError(t("fillAllFields"));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t("validEmail"));
      return;
    }

    const phoneDigits = phone.replace(/\D/g, "");
    const phoneValid =
      !phone ||
      phoneDigits.length === 10 ||
      (phoneDigits.length === 12 && phoneDigits.startsWith("91"));
    if (!phoneValid) {
      setError(t("validEmail"));
      return;
    }

    setLoading(true);

    try {
      await fetch(GOOGLE_SHEET_WEB_APP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ name, email, company, phone, message }),
        redirect: "manual",
      });
      setSubmitted(true);
    } catch {
      setError(t("wrongCredentials"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar showProductLinks={false} />
      <main className="border-b border-line bg-canvas">
        <section className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="section-label">{t("inquiry")}</span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl md:text-6xl">
              {t("letsTalk")}
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              {t("inquirySub")}
            </p>

            <div className="mt-10 space-y-8">
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-muted">
                  {t("visitUs")}
                </div>
                <p className="mt-2 text-ink">
                  Shree Maa Coop, Viman Nagar,
                  <br />
                  Pune, Maharashtra — 411014
                </p>
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-muted">
                  {t("email")}
                </div>
                <a
                  href="mailto:hello@noxusware.com"
                  className="mt-2 inline-block text-accent hover:text-ink"
                >
                  hello@noxusware.com
                </a>
              </div>
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl border border-line">
              <iframe
                title="NoxusWare location"
                src="https://www.google.com/maps?q=Shree%20Maa%20Coop%2C%20Viman%20Nagar%2C%20Pune%2C%20Maharashtra%20411014&output=embed"
                className="h-72 w-full map-dark"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div>
            <div className="glow rounded-2xl border border-line bg-surface/80 p-8">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent/15 text-2xl text-accent">
                    ✓
                  </div>
                  <h2 className="mt-5 text-2xl font-semibold">{t("thankYou")}</h2>
                  <p className="mt-2 text-muted">{t("inquiryReceived")}</p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sm font-semibold text-accent hover:text-ink"
                  >
                    {t("sendAnother")}
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-semibold tracking-tight">
                    {t("sendInquiry")}
                  </h2>
                  <p className="mt-2 text-sm text-muted">{t("fillForm")}</p>

                  <form onSubmit={onSubmit} className="mt-8 space-y-5">
                    <div>
                      <label htmlFor="name" className="mb-2 block text-sm font-medium">
                        {t("name")}
                      </label>
                      <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t("yourFullName")}
                        required
                        className="h-12 w-full rounded-xl border border-line bg-canvas px-4 text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
                      />
                    </div>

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
                        required
                        className="h-12 w-full rounded-xl border border-line bg-canvas px-4 text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
                      />
                    </div>

                    <div>
                      <label htmlFor="company" className="mb-2 block text-sm font-medium">
                        {t("companyOptional")}
                      </label>
                      <input
                        id="company"
                        type="text"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={t("yourCompanyName")}
                        className="h-12 w-full rounded-xl border border-line bg-canvas px-4 text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="mb-2 block text-sm font-medium">
                        {t("phoneOptional")}
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t("phonePlaceholder")}
                        className="h-12 w-full rounded-xl border border-line bg-canvas px-4 text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="mb-2 block text-sm font-medium">
                        {t("description")}
                      </label>
                      <textarea
                        id="message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={t("messagePlaceholder")}
                        required
                        rows={5}
                        className="w-full resize-none rounded-xl border border-line bg-canvas px-4 py-3 text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
                      />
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
                      {loading ? t("sending") : t("submitInquiry")}{" "}
                      <span aria-hidden="true">→</span>
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
