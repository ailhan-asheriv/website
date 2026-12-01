"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

const API_BASE =
  process.env.NEXT_PUBLIC_ASHFI_API_URL?.replace(/\/$/, "") ||
  "https://www.asheriv.com/fleetintelligence/api";

const MESSAGE_MAX = 500;

const content = {
  en: {
    headlinePrefix: "The analysis we prepared for",
    headlineFallback: "Request a vessel analysis",
    name: "Full name",
    namePlaceholder: "Your name",
    email: "Work email",
    emailPlaceholder: "you@company.com",
    company: "Company / fleet operator",
    companyPlaceholder: "Company name",
    phone: "Phone (optional)",
    phonePlaceholder: "+90 …",
    fleetSize: "Fleet size (optional)",
    fleetSizePlaceholder: "Select fleet size",
    fleetOptions: [
      { value: "", label: "Select fleet size" },
      { value: "1-5 vessels", label: "1-5 vessels" },
      { value: "6-20 vessels", label: "6-20 vessels" },
      { value: "21-50 vessels", label: "21-50 vessels" },
      { value: "50+ vessels", label: "50+ vessels" },
    ],
    message: "Anything you'd like to add (optional)",
    messagePlaceholder: "Optional notes",
    consent:
      "I agree that ASHERIV may store these details and contact me about this analysis.",
    consentRequired: "Please confirm you agree before submitting.",
    submit: "Submit",
    sending: "Sending...",
    success:
      "Thank you. We have recorded your request and will follow up about this analysis.",
    error: "Something went wrong. Please try again or email us at info@asheriv.com",
    required: "This field is required",
    invalidEmail: "Please enter a valid work email",
    privacyLink: "Privacy policy",
  },
  tr: {
    headlinePrefix: "Hazırladığımız analiz:",
    headlineFallback: "Gemi analizi talep edin",
    name: "Ad soyad",
    namePlaceholder: "Adınız",
    email: "İş e-postası",
    emailPlaceholder: "siz@sirket.com",
    company: "Şirket / filo operatörü",
    companyPlaceholder: "Şirket adı",
    phone: "Telefon (isteğe bağlı)",
    phonePlaceholder: "+90 …",
    fleetSize: "Filo büyüklüğü (isteğe bağlı)",
    fleetSizePlaceholder: "Filo büyüklüğünü seçin",
    fleetOptions: [
      { value: "", label: "Filo büyüklüğünü seçin" },
      { value: "1-5 vessels", label: "1-5 gemi" },
      { value: "6-20 vessels", label: "6-20 gemi" },
      { value: "21-50 vessels", label: "21-50 gemi" },
      { value: "50+ vessels", label: "50+ gemi" },
    ],
    message: "Eklemek istediğiniz bir şey (opsiyonel)",
    messagePlaceholder: "İsteğe bağlı not",
    consent:
      "ASHERIV'in bu bilgileri saklamasına ve bu analiz hakkında benimle iletişime geçmesine izin veriyorum.",
    consentRequired: "Göndermeden önce onay kutusunu işaretleyin.",
    submit: "Gönder",
    sending: "Gönderiliyor...",
    success:
      "Teşekkürler. Talebiniz kaydedildi; bu analiz hakkında sizinle iletişime geçeceğiz.",
    error: "Bir sorun oluştu. Lütfen tekrar deneyin veya info@asheriv.com adresine yazın",
    required: "Bu alan zorunludur",
    invalidEmail: "Lütfen geçerli bir iş e-postası girin",
    privacyLink: "Gizlilik politikası",
  },
} as const;

/** Same field chrome as ContactForm — token colours from tailwind.config */
const inputClass =
  "w-full px-4 py-3 bg-white/[0.04] border border-white/10 text-white placeholder-[#6B7280] rounded-lg focus:border-cyan focus:outline-none focus:ring-1 focus:ring-cyan/30 transition-all text-sm";

const labelClass =
  "block text-xs font-medium text-muted mb-2 uppercase tracking-wide";

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

type Resolved = {
  vessel_name?: string | null;
  company?: string | null;
  imo?: string | null;
  company_code?: string | null;
  email?: string | null;
};

type Prefill = {
  imo?: string | null;
  company?: string | null;
  vessel_name?: string | null;
};

export default function AshfiDemoForm({
  locale,
  prefill,
  compactHeadline,
}: {
  locale: string;
  /** Optional vessel context from MRV check (no outreach token required). */
  prefill?: Prefill;
  /** When true, use a shorter result-page headline. */
  compactHeadline?: boolean;
}) {
  const t = content[locale as keyof typeof content] ?? content.en;
  const search = useSearchParams();
  const c = search.get("c") || "";
  const v = search.get("v") || prefill?.imo || "";
  const k = search.get("k") || "";

  const [resolved, setResolved] = useState<Resolved>({
    imo: prefill?.imo || null,
    company: prefill?.company || null,
    vessel_name: prefill?.vessel_name || null,
  });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: prefill?.company || "",
    phone: "",
    fleet_size: "",
    message: "",
  });
  const [consent, setConsent] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const headlineVessel = useMemo(
    () =>
      resolved.vessel_name ||
      prefill?.vessel_name ||
      (resolved.imo || v || prefill?.imo ? `IMO ${resolved.imo || v || prefill?.imo}` : ""),
    [resolved.vessel_name, resolved.imo, v, prefill?.vessel_name, prefill?.imo]
  );

  useEffect(() => {
    if (!prefill?.imo && !prefill?.vessel_name && !prefill?.company) return;
    setResolved((prev) => ({
      ...prev,
      vessel_name: prefill.vessel_name ?? prev.vessel_name ?? null,
      company: prefill.company ?? prev.company ?? null,
      imo: prefill.imo ?? prev.imo ?? null,
    }));
    setFormData((prev) => ({
      ...prev,
      // Replace company when MRV selection changes (do not keep prior vessel's company).
      company: prefill.company ?? prev.company,
    }));
  }, [prefill?.imo, prefill?.company, prefill?.vessel_name]);

  useEffect(() => {
    if (!k) return;
    let cancelled = false;

    const mergeResolved = (partial: Resolved) => {
      if (cancelled) return;
      setResolved((prev) => ({
        vessel_name: partial.vessel_name || prev.vessel_name || null,
        company: partial.company || prev.company || null,
        imo: partial.imo || prev.imo || null,
        company_code: partial.company_code || prev.company_code || null,
        email: partial.email || prev.email || null,
      }));
      setFormData((prev) => ({
        ...prev,
        company: prev.company || (partial.company ? String(partial.company) : "") || prev.company,
        email: prev.email || (partial.email ? String(partial.email) : "") || prev.email,
      }));
    };

    // Same token → same headline/company on EN and TR: decode payload first,
    // then merge API resolve without wiping non-empty fields with empties.
    try {
      const bodyB64 = k.split(".")[0];
      if (bodyB64) {
        const pad = "=".repeat((4 - (bodyB64.length % 4)) % 4);
        const json = JSON.parse(
          atob(bodyB64.replace(/-/g, "+").replace(/_/g, "/") + pad)
        );
        if (json && typeof json === "object") {
          mergeResolved({
            vessel_name: json.n || null,
            company: json.co || null,
            imo: json.v || v || null,
            company_code: json.c || c || null,
            email: json.e || null,
          });
        }
      }
    } catch {
      /* ignore local decode errors */
    }

    async function boot() {
      try {
        const resolveRes = await fetch(
          `${API_BASE}/outreach/landing-resolve?k=${encodeURIComponent(k)}`
        );
        if (resolveRes.ok) {
          const body = (await resolveRes.json()) as Resolved;
          mergeResolved(body);
        }
      } catch {
        /* ignore resolve errors — form still usable */
      }
      try {
        await fetch(`${API_BASE}/outreach/landing-open`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ c: c || null, v: v || null, k }),
        });
      } catch {
        /* open tracking best-effort */
      }
    }
    boot();
    return () => {
      cancelled = true;
    };
  }, [c, v, k]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const nextValue =
      name === "message" ? value.slice(0, MESSAGE_MAX) : value;
    setFormData((prev) => ({ ...prev, [name]: nextValue }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
    setSubmitError("");
  };

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = t.required;
    if (!formData.email.trim()) errors.email = t.required;
    else if (!isValidEmail(formData.email.trim())) errors.email = t.invalidEmail;
    if (!formData.company.trim()) errors.company = t.required;
    if (!consent) errors.consent = t.consentRequired;
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    setSubmitError("");
    try {
      const response = await fetch(`${API_BASE}/demo-request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          phone: formData.phone.trim() || null,
          fleet_size: formData.fleet_size || null,
          message: formData.message.trim().slice(0, MESSAGE_MAX) || null,
          imo: v || resolved.imo || prefill?.imo || null,
          locale: locale === "tr" ? "tr" : "en",
          consent: true,
          c: c || resolved.company_code || null,
          v: v || resolved.imo || prefill?.imo || null,
          k: k || null,
        }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.detail || "Request failed");
      }
      setIsSuccess(true);
    } catch {
      setSubmitError(t.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="rounded-card border border-cyan/30 bg-cyan/10 p-6 text-center">
        <p className="text-white font-medium">{t.success}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-xl mx-auto">
      <div>
        <h1
          className={`font-sans font-bold text-offwhite leading-tight ${
            compactHeadline ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"
          }`}
        >
          {headlineVessel ? (
            <>
              {t.headlinePrefix} <span className="text-cyan">{headlineVessel}</span>
            </>
          ) : (
            t.headlineFallback
          )}
        </h1>
        {(resolved.company || prefill?.company) ? (
          <p className="mt-3 text-sm text-muted">{resolved.company || prefill?.company}</p>
        ) : null}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div>
          <label htmlFor="ashfi-name" className={labelClass}>
            {t.name}
          </label>
          <input
            type="text"
            id="ashfi-name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={inputClass}
            placeholder={t.namePlaceholder}
          />
          {fieldErrors.name && <p className="mt-1 text-xs text-signal">{fieldErrors.name}</p>}
        </div>

        <div>
          <label htmlFor="ashfi-company" className={labelClass}>
            {t.company}
          </label>
          <input
            type="text"
            id="ashfi-company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className={inputClass}
            placeholder={t.companyPlaceholder}
          />
          {fieldErrors.company && (
            <p className="mt-1 text-xs text-signal">{fieldErrors.company}</p>
          )}
        </div>

        <div>
          <label htmlFor="ashfi-email" className={labelClass}>
            {t.email}
          </label>
          <input
            type="email"
            id="ashfi-email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={inputClass}
            placeholder={t.emailPlaceholder}
          />
          {fieldErrors.email && <p className="mt-1 text-xs text-signal">{fieldErrors.email}</p>}
        </div>

        <div>
          <label htmlFor="ashfi-phone" className={labelClass}>
            {t.phone}
          </label>
          <input
            type="tel"
            id="ashfi-phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={inputClass}
            placeholder={t.phonePlaceholder}
          />
        </div>

        <div>
          <label htmlFor="ashfi-fleet-size" className={labelClass}>
            {t.fleetSize}
          </label>
          <select
            id="ashfi-fleet-size"
            name="fleet_size"
            value={formData.fleet_size}
            onChange={handleChange}
            className={inputClass}
          >
            {t.fleetOptions.map((option) => (
              <option key={option.value || "empty"} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="ashfi-message" className={labelClass}>
            {t.message}
          </label>
          <textarea
            id="ashfi-message"
            name="message"
            rows={4}
            maxLength={MESSAGE_MAX}
            value={formData.message}
            onChange={handleChange}
            className={`${inputClass} resize-none`}
            placeholder={t.messagePlaceholder}
          />
          <p className="mt-1 text-xs text-muted text-right">
            {formData.message.length}/{MESSAGE_MAX}
          </p>
        </div>

        <label className="flex items-start gap-3 text-sm text-muted-light cursor-pointer">
          <input
            type="checkbox"
            className="mt-1 accent-cyan"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              setFieldErrors((prev) => {
                const next = { ...prev };
                delete next.consent;
                return next;
              });
            }}
          />
          <span>
            {t.consent}{" "}
            <a
              href={locale === "tr" ? "/tr/privacy" : "/en/privacy"}
              className="link-arrow underline"
            >
              {t.privacyLink}
            </a>
          </span>
        </label>
        {fieldErrors.consent && (
          <p className="text-xs text-signal">{fieldErrors.consent}</p>
        )}

        {submitError && (
          <div className="rounded-card border border-signal/30 bg-signal/10 px-4 py-3 text-sm text-signal">
            {submitError}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? t.sending : t.submit}
        </button>
      </form>
    </div>
  );
}
