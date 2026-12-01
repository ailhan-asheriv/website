"use client";

import { FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

const API_BASE =
  process.env.NEXT_PUBLIC_ASHFI_API_URL?.replace(/\/$/, "") ||
  "https://www.asheriv.com/fleetintelligence/api";

/** Same field chrome as ContactForm / AshfiDemoForm */
const inputClass =
  "w-full px-4 py-3 bg-white/[0.04] border border-white/10 text-white placeholder-[#6B7280] rounded-lg focus:border-cyan focus:outline-none focus:ring-1 focus:ring-cyan/30 transition-all text-sm";

const labelClass =
  "block text-xs font-medium text-muted mb-2 uppercase tracking-wide";

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function UnsubscribeClient({ locale }: { locale: string }) {
  const search = useSearchParams();
  const token = search.get("t") || "";
  const [status, setStatus] = useState<"idle" | "working" | "done" | "form" | "submitting">(
    "idle",
  );
  const [detail, setDetail] = useState("");
  const [email, setEmail] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [submitError, setSubmitError] = useState("");

  const copy =
    locale === "tr"
      ? {
          title: "Liste dışı kalma",
          working: "İşleminiz yapılıyor…",
          done: "Adresiniz listeden çıkarıldı. Bundan sonra soğuk çıkış mailleri gönderilmeyecek.",
          formIntro:
            "Bu bağlantı kullanılamıyor. Çıkmak için e-posta adresinizi yazın.",
          emailLabel: "E-posta",
          emailPlaceholder: "siz@sirket.com",
          submit: "Listeden çıkar",
          submitting: "İşleniyor…",
          invalidEmail: "Geçerli bir e-posta girin",
          formError: "İşlem başarısız. Tekrar deneyin veya info@asheriv.com yazın.",
        }
      : {
          title: "Unsubscribe",
          working: "Removing your address…",
          done: "You have been removed from outreach. We will not send further cold emails to this address.",
          formIntro:
            "This link could not be used. Enter your email address to unsubscribe.",
          emailLabel: "Email",
          emailPlaceholder: "you@company.com",
          submit: "Unsubscribe",
          submitting: "Working…",
          invalidEmail: "Please enter a valid email",
          formError: "Something went wrong. Try again or email info@asheriv.com.",
        };

  async function postUnsubscribe(body: { t?: string; email?: string }) {
    const res = await fetch(`${API_BASE}/outreach/unsubscribe`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const payload = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(payload.detail || "failed");
    return payload;
  }

  useEffect(() => {
    if (!token) {
      setStatus("form");
      setDetail(copy.formIntro);
      return;
    }
    let cancelled = false;
    async function run() {
      setStatus("working");
      try {
        await postUnsubscribe({ t: token });
        if (!cancelled) {
          setStatus("done");
          setDetail(copy.done);
        }
      } catch {
        if (!cancelled) {
          setStatus("form");
          setDetail(copy.formIntro);
        }
      }
    }
    run();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, locale]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!isValidEmail(trimmed)) {
      setFieldError(copy.invalidEmail);
      return;
    }
    setFieldError("");
    setSubmitError("");
    setStatus("submitting");
    try {
      // Email-only: do not re-send a broken token (wrong type / bad sig).
      await postUnsubscribe({ email: trimmed });
      setStatus("done");
      setDetail(copy.done);
    } catch {
      setStatus("form");
      setSubmitError(copy.formError);
    }
  };

  return (
    <div className="max-w-lg mx-auto text-center space-y-4 pt-28 pb-20 px-6">
      <h1 className="font-sans text-3xl font-bold text-offwhite">{copy.title}</h1>
      {(status === "working" || status === "done" || status === "idle") && (
        <p className="text-sm leading-relaxed text-muted-light">
          {status === "working" ? copy.working : detail}
        </p>
      )}
      {(status === "form" || status === "submitting") && (
        <div className="text-left space-y-5">
          <p className="text-sm leading-relaxed text-muted-light text-center">{detail || copy.formIntro}</p>
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="unsub-email" className={labelClass}>
                {copy.emailLabel}
              </label>
              <input
                id="unsub-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(ev) => setEmail(ev.target.value)}
                placeholder={copy.emailPlaceholder}
                className={inputClass}
                disabled={status === "submitting"}
              />
              {fieldError ? (
                <p className="mt-2 text-xs text-signal">{fieldError}</p>
              ) : null}
            </div>
            {submitError ? <p className="text-xs text-signal">{submitError}</p> : null}
            <button
              type="submit"
              disabled={status === "submitting"}
              className="btn-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "submitting" ? copy.submitting : copy.submit}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
