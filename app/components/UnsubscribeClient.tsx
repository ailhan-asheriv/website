"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

const API_BASE =
  process.env.NEXT_PUBLIC_ASHFI_API_URL?.replace(/\/$/, "") ||
  "https://www.asheriv.com/fleetintelligence/api";

export default function UnsubscribeClient({ locale }: { locale: string }) {
  const search = useSearchParams();
  const token = search.get("t") || "";
  const [status, setStatus] = useState<"idle" | "working" | "done" | "error">("idle");
  const [detail, setDetail] = useState("");

  const copy =
    locale === "tr"
      ? {
          title: "Liste dışı kalma",
          working: "İşleminiz yapılıyor…",
          done: "Adresiniz listeden çıkarıldı. Bundan sonra soğuk çıkış mailleri gönderilmeyecek.",
          error: "Bağlantı geçersiz veya süresi dolmuş. info@asheriv.com adresine yazın.",
          missing: "Eksik bağlantı. Lütfen e-postadaki bağlantıyı kullanın.",
        }
      : {
          title: "Unsubscribe",
          working: "Removing your address…",
          done: "You have been removed from outreach. We will not send further cold emails to this address.",
          error: "This link is invalid or expired. Email info@asheriv.com if you need help.",
          missing: "Missing token. Please use the link from your email.",
        };

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setDetail(copy.missing);
      return;
    }
    let cancelled = false;
    async function run() {
      setStatus("working");
      try {
        const res = await fetch(`${API_BASE}/outreach/unsubscribe`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ t: token }),
        });
        const body = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(body.detail || "failed");
        if (!cancelled) {
          setStatus("done");
          setDetail(copy.done);
        }
      } catch {
        if (!cancelled) {
          setStatus("error");
          setDetail(copy.error);
        }
      }
    }
    run();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, locale]);

  return (
    <div className="max-w-lg mx-auto text-center space-y-4 pt-28 pb-20 px-6">
      <h1 className="font-sans text-3xl font-bold text-offwhite">{copy.title}</h1>
      <p
        className={`text-sm leading-relaxed ${
          status === "error" ? "text-signal" : "text-muted-light"
        }`}
      >
        {status === "working" ? copy.working : detail}
      </p>
    </div>
  );
}
