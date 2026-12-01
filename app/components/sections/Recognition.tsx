"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { colors, fontStacks } from "../../../lib/design-tokens";

type BadgeDef = {
  id: string;
  src: string;
  width: number;
  height: number;
  /** CSS width classes — desktop ~220px, mobile ~160px for EU badge */
  frameClass: string;
  alt: { en: string; tr: string };
  tip: { en: string; tr: string };
  href?: string;
};

const badges: BadgeDef[] = [
  {
    id: "itu-cekirdek",
    src: "/images/badges/itu-cekirdek-2026.png",
    width: 426,
    height: 313,
    frameClass: "w-[160px] sm:w-[220px]",
    alt: {
      en: "İTÜ Çekirdek Acceleration Startup 2026",
      tr: "İTÜ Çekirdek Acceleration Startup 2026",
    },
    tip: {
      en: "Accepted into İTÜ Çekirdek Acceleration Program 2026.",
      tr: "İTÜ Çekirdek 2026 hızlandırma programına kabul edildik.",
    },
  },
  {
    id: "teknogirisim",
    src: "/images/badges/teknogirisim-rozet.png",
    width: 447,
    height: 184,
    frameClass: "w-[160px] sm:w-[220px]",
    alt: {
      en: "TeknoGirişim Badge — Presidency of Defence Industries (SSB)",
      tr: "TeknoGirişim Rozeti — Savunma Sanayii Başkanlığı (SSB)",
    },
    tip: {
      en: "Official TeknoGirişim recognition from Türkiye’s Presidency of Defence Industries (SSB).",
      tr: "Savunma Sanayii Başkanlığı TeknoGirişim Rozeti (SSB).",
    },
  },
  {
    id: "nvidia-inception",
    src: "/images/badges/nvidia-inception-program-badge.png",
    width: 501,
    height: 216,
    frameClass: "w-[160px] sm:w-[220px]",
    alt: {
      en: "NVIDIA Inception Program badge",
      tr: "NVIDIA Inception Program rozeti",
    },
    tip: {
      en: "A'SHERIV is a member of NVIDIA Inception Program.",
      tr: "A'SHERIV, NVIDIA Inception Program üyesidir.",
    },
  },
  {
    id: "women-techeu",
    src: "/images/badges/wteu-winner-horizontal-blue.png",
    width: 3000,
    height: 1408,
    frameClass: "w-[160px] sm:w-[220px]",
    alt: {
      en: "Women TechEU Cohort 5 winner, funded by the European Union",
      tr: "Women TechEU Cohort 5 winner, funded by the European Union",
    },
    tip: {
      en: "ASHERIV was selected for Women TechEU Cohort 5, the European Innovation Council programme for women-led deep tech companies. 3.6% of applicants were selected. The programme runs from December 2026 to June 2027.",
      tr: "ASHERIV, kadın liderliğindeki deep tech şirketleri için European Innovation Council programı Women TechEU Cohort 5’e seçildi. Başvuranların %3,6’sı seçildi. Program Aralık 2026 – Haziran 2027 arasında yürütülüyor.",
    },
    href: "https://womentecheurope.eu/",
  },
];

const labels = {
  en: "RECOGNITION",
  tr: "TANINMA",
} as const;

export default function Recognition() {
  const params = useParams();
  const lang = ((params?.lang as string) ?? (params?.locale as string) ?? "en") as
    | "en"
    | "tr";
  const label = labels[lang] ?? labels.en;

  const [tip, setTip] = useState<{
    x: number;
    y: number;
    visible: boolean;
    text: string;
    anchorId: string | null;
  }>({ x: 0, y: 0, visible: false, text: "", anchorId: null });

  const showTip = useCallback((x: number, y: number, text: string, anchorId: string) => {
    setTip({ x, y, visible: true, text, anchorId });
  }, []);

  const hideTip = useCallback(() => {
    setTip((prev) => ({ ...prev, visible: false, anchorId: null }));
  }, []);

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLElement>, text: string, anchorId: string) => {
      showTip(e.clientX + 14, e.clientY + 14, text, anchorId);
    },
    [showTip],
  );

  /** Mobile / touch: tap opens the existing tooltip (no hover). */
  const onTouchOpen = useCallback(
    (e: React.TouchEvent<HTMLElement>, text: string, anchorId: string) => {
      const t = e.touches[0];
      if (!t) return;
      showTip(t.clientX + 14, t.clientY + 14, text, anchorId);
    },
    [showTip],
  );

  useEffect(() => {
    if (!tip.visible) return;
    const onDoc = (ev: Event) => {
      const target = ev.target as HTMLElement | null;
      if (target?.closest?.(`[data-badge-id="${tip.anchorId}"]`)) return;
      hideTip();
    };
    document.addEventListener("touchstart", onDoc, { passive: true });
    document.addEventListener("click", onDoc);
    return () => {
      document.removeEventListener("touchstart", onDoc);
      document.removeEventListener("click", onDoc);
    };
  }, [tip.visible, tip.anchorId, hideTip]);

  return (
    <section
      id="recognition"
      aria-labelledby="recognition-heading"
      className="border-t border-[#E5E7EB] bg-white px-6 py-16 text-[#1A1A2E] sm:px-10 lg:px-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="text-left"
        >
          <h2
            id="recognition-heading"
            className="text-xs font-semibold tracking-[0.24em] text-[#00D4FF]"
          >
            {label}
          </h2>

          <div className="mt-8 flex flex-wrap items-center gap-8 sm:gap-10">
            {badges.map((badge) => {
              const tipText = badge.tip[lang] ?? badge.tip.en;
              const altText = badge.alt[lang] ?? badge.alt.en;
              const image = (
                <Image
                  src={badge.src}
                  alt={altText}
                  width={badge.width}
                  height={badge.height}
                  className="h-auto w-full object-contain"
                  sizes="(max-width: 640px) 160px, 220px"
                  priority={false}
                />
              );

              return (
                <div
                  key={badge.id}
                  data-badge-id={badge.id}
                  className={`relative inline-block ${badge.frameClass}`}
                  onMouseMove={(e) => onMove(e, tipText, badge.id)}
                  onMouseEnter={(e) => onMove(e, tipText, badge.id)}
                  onMouseLeave={hideTip}
                  onTouchStart={(e) => onTouchOpen(e, tipText, badge.id)}
                >
                  {badge.href ? (
                    <a
                      href={badge.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                      aria-label={altText}
                    >
                      {image}
                    </a>
                  ) : (
                    image
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {tip.visible ? (
        <div
          role="tooltip"
          className="pointer-events-none fixed z-[80] max-w-[16rem] rounded-md px-2.5 py-1.5 text-[11px] leading-snug shadow-lg"
          style={{
            left: tip.x,
            top: tip.y,
            backgroundColor: colors.navyDeep,
            color: colors.offWhite,
            fontFamily: fontStacks.body,
          }}
        >
          {tip.text}
        </div>
      ) : null}
    </section>
  );
}
