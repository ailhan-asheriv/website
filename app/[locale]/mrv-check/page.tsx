import { Suspense } from "react";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import PageScaffold from "../../components/sections/PageScaffold";
import Section from "../../components/sections/Section";
import MrvSearchForm from "../../components/MrvSearchForm";
import { loadMrvPanel, resolveMrvQuery } from "../../../lib/mrv-panel";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "https://www.asheriv.com";

export const metadata: Metadata = {
  title: "MRV fuel check — 2022–2025 fuel per mile vs segment median",
  description:
    "Look up any of 3,555 vessels in the balanced EU MRV panel. See 2022–2025 fuel per nautical mile versus the segment median. No account required.",
  alternates: { canonical: `${baseUrl}/en/mrv-check` },
};

export default async function MrvCheckPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { locale } = await params;
  const { q } = await searchParams;
  const loc = locale === "tr" ? "tr" : "en";
  const panel = loadMrvPanel();
  const query = (q || "").trim();

  if (query) {
    const hit = resolveMrvQuery(query);
    if (hit) {
      redirect(`/${loc}/mrv-check/${hit.imo}`);
    }
  }

  return (
    <>
      <Navigation />
      <main id="main-content" className="min-h-screen bg-navy">
        <PageScaffold
          locale={loc}
          title="MRV fuel check"
          intro="Enter an IMO or vessel name. See 2022–2025 fuel per mile against the segment median — including ships that improved. No account required."
        />
        <Section variant="dark" id="mrv-check">
          <div className="space-y-10">
            {loc === "tr" ? (
              <p className="text-sm text-muted">
                Bu araç şimdilik İngilizce. / This tool is in English for now.
              </p>
            ) : null}

            <Suspense fallback={null}>
              <MrvSearchForm locale={loc} initialQuery={query} panelCount={panel.meta.n} />
            </Suspense>

            {query ? (
              <div className="rounded-card border border-white/10 bg-white/[0.03] p-5 space-y-3 max-w-2xl">
                <h2 className="font-sans text-xl font-bold text-offwhite">
                  Not in the four-year panel
                </h2>
                <p className="text-sm text-muted-light leading-relaxed">
                  No match for “{query}”. Common reasons: missing fuel-per-mile in one of the four
                  THETIS-MRV years, or fewer than {panel.meta.hours_floor} hours at sea in at least
                  one of those years. The panel only includes ships with complete, comparable
                  intensity data across all four reporting years.
                </p>
              </div>
            ) : null}

            <details className="max-w-2xl text-sm text-muted-light leading-relaxed border border-white/10 rounded-card p-4">
              <summary className="cursor-pointer text-offwhite font-medium">
                Method and sources
              </summary>
              <div className="mt-4 space-y-3">
                <p>
                  <strong className="text-offwhite">Source:</strong> {panel.meta.source}. Publication
                  label: {panel.meta.thetis_cache_label}.
                </p>
                <p>{panel.meta.panel_rule}</p>
                <p>{panel.meta.bunker_note}</p>
                <p>
                  <Link href={`/${loc}/privacy`} className="text-cyan underline">
                    Privacy notice
                  </Link>
                  . Search does not require an account; vessel pages are public HTML.
                </p>
              </div>
            </details>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
