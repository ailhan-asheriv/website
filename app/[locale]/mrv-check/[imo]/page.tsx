import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navigation from "../../../components/Navigation";
import Footer from "../../../components/Footer";
import Section from "../../../components/sections/Section";
import MrvVesselView from "../../../components/MrvVesselView";
import {
  getVesselByImo,
  loadMrvPanel,
  vesselPageDescription,
  vesselPageTitle,
} from "../../../../lib/mrv-panel";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "https://www.asheriv.com";

/** Pre-render English vessel pages for search indexing; other locales on demand. */
export function generateStaticParams() {
  const panel = loadMrvPanel();
  return panel.vessels.map((v) => ({ locale: "en", imo: v.imo }));
}

export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; imo: string }>;
}): Promise<Metadata> {
  const { locale, imo } = await params;
  const vessel = getVesselByImo(imo);
  if (!vessel) {
    return { title: "Vessel not in MRV panel" };
  }
  const title = vesselPageTitle(vessel);
  const description = vesselPageDescription(vessel);
  const url = `${baseUrl}/${locale}/mrv-check/${vessel.imo}`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      type: "article",
      siteName: "ASHERIV",
    },
    alternates: {
      canonical: `${baseUrl}/en/mrv-check/${vessel.imo}`,
      languages: {
        en: `${baseUrl}/en/mrv-check/${vessel.imo}`,
        tr: `${baseUrl}/tr/mrv-check/${vessel.imo}`,
      },
    },
  };
}

export default async function MrvVesselPage({
  params,
}: {
  params: Promise<{ locale: string; imo: string }>;
}) {
  const { locale, imo } = await params;
  const loc = locale === "tr" ? "tr" : "en";
  const digits = imo.replace(/\D/g, "");
  if (digits.length !== 7) notFound();
  const vessel = getVesselByImo(digits);
  if (!vessel) notFound();

  return (
    <>
      <Navigation />
      <main id="main-content" className="min-h-screen bg-navy">
        <Section variant="dark" className="pt-28 sm:pt-32">
          {loc === "tr" ? (
            <p className="text-sm text-muted mb-6">
              Bu araç şimdilik İngilizce. / This tool is in English for now.
            </p>
          ) : null}
          <Suspense fallback={<p className="text-muted">Loading form…</p>}>
            <MrvVesselView vessel={vessel} locale={loc} />
          </Suspense>
        </Section>
      </main>
      <Footer />
    </>
  );
}
