"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

const API_BASE =
  process.env.NEXT_PUBLIC_ASHFI_API_URL?.replace(/\/$/, "") ||
  "https://www.asheriv.com/fleetintelligence/api";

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
    phonePlaceholder: "+1 …",
    fleetSize: "Fleet size (optional)",
    fleetSizePlaceholder: "Select fleet size",
    fleetOptions: [
      { value: "", label: "Select fleet size" },
      { value: "1-5 vessels", label: "1-5 vessels" },
      { value: "6-20 vessels", label: "6-20 vessels" },
      { value: "21-50 vessels", label: "21-50 vessels" },
      { value: "50+ vessels", label: "50+ vessels" },
    ],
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

const inputClass =
  "w-full px-4 py-3 bg-white/[0.04] border border-white/10 text-white placeholder-[#6B7280] rounded-lg focus:border-[#00D4FF] focus:outline-none focus:ring-1 focus:ring-[#00D4FF]/30 transition-all text-sm";

const labelClass =
  "block text-xs font-medium text-[#9CA3AF] mb-2 uppercase tracking-wide";

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

type Resolved = {
  vessel_name?: string | null;
  company?: string | null;
  imo?: string | null;
  company_code?: string | null;
};

export default function AshfiDemoForm({ locale }: { locale: string }) {
  const t = content[locale as keyof typeof content] ?? content.en;
  const search = useSearchParams();
  const c = search.get("c") || "";
  const v = search.get("v") || "";
  const k = search.get("k") || "";

  const [resolved, setResolved] = useState<Resolved>({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    fleet_size: "",
  });
  const [consent, setConsent] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const headlineVessel = useMemo(
    () => resolved.vessel_name || (resolved.imo || v ? `IMO ${resolved.imo || v}` : ""),
    [resolved.vessel_name, resolved.imo, v]
  );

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
      }));
      const company = partial.company;
      if (company) {
        setFormData((prev) => ({
          ...prev,
          company: prev.company || String(company),
        }));
      }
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
    setFormData((prev) => ({ ...prev, [name]: value }));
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
          imo: v || resolved.imo || null,
          locale: locale === "tr" ? "tr" : "en",
          consent: true,
          c: c || resolved.company_code || null,
          v: v || resolved.imo || null,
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
      <div className="rounded-xl border border-[#00D4FF]/30 bg-[#00D4FF]/10 p-6 text-center">
        <p className="text-white font-medium">{t.success}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-xl mx-auto">
      <div>
        <h1 className="font-sans text-3xl sm:text-4xl font-bold text-white leading-tight">
          {headlineVessel ? (
            <>
              {t.headlinePrefix} <span className="text-[#00D4FF]">{headlineVessel}</span>
            </>
          ) : (
            t.headlineFallback
          )}
        </h1>
        {resolved.company ? (
          <p className="mt-3 text-sm text-[#9CA3AF]">{resolved.company}</p>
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
          {fieldErrors.name && <p className="mt-1 text-xs text-[#FF3D3D]">{fieldErrors.name}</p>}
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
            <p className="mt-1 text-xs text-[#FF3D3D]">{fieldErrors.company}</p>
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
          {fieldErrors.email && <p className="mt-1 text-xs text-[#FF3D3D]">{fieldErrors.email}</p>}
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

        <label className="flex items-start gap-3 text-sm text-[#CBD5E1] cursor-pointer">
          <input
            type="checkbox"
            className="mt-1"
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
              className="text-[#00D4FF] underline"
            >
              {t.privacyLink}
            </a>
          </span>
        </label>
        {fieldErrors.consent && (
          <p className="text-xs text-[#FF3D3D]">{fieldErrors.consent}</p>
        )}

        {submitError && (
          <div className="rounded-lg border border-[#FF3D3D]/30 bg-[#FF3D3D]/10 px-4 py-3 text-sm text-[#fca5a5]">
            {submitError}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto px-6 py-3 rounded-md bg-[#00D4FF] text-[#0A0F1E] text-sm font-semibold transition hover:bg-[#67E5FF] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? t.sending : t.submit}
        </button>
      </form>
    </div>
  );
}
