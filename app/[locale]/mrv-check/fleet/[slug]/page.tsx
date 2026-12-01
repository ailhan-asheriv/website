import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navigation from "../../../../components/Navigation";
import Footer from "../../../../components/Footer";
import Section from "../../../../components/sections/Section";
import {
  fmtPct,
  listCompanySlugs,
  loadMrvPanel,
  slugToCompany,
  vesselsForCompany,
} from "../../../../../lib/mrv-panel";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "https://www.asheriv.com";

export function generateStaticParams() {
  return listCompanySlugs().map((slug) => ({ locale: "en", slug }));
}

export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const company = slugToCompany(slug);
  if (!company) return { title: "Fleet not found" };
  const rows = vesselsForCompany(company);
  const title = `${company} — ${rows.length} vessels in the 2022–2025 MRV fuel panel`;
  const description = `Compare ${rows.length} ${company} vessels on EU MRV fuel per nautical mile (2022–2025) versus their segment medians.`;
  return {
    title,
    description,
    openGraph: { title, description, url: `${baseUrl}/${locale}/mrv-check/fleet/${slug}` },
    alternates: { canonical: `${baseUrl}/en/mrv-check/fleet/${slug}` },
  };
}

export default async function MrvFleetPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc = locale === "tr" ? "tr" : "en";
  const company = slugToCompany(slug);
  if (!company) notFound();
  const rows = vesselsForCompany(company);
  if (rows.length === 0) notFound();
  const panel = loadMrvPanel();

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
          <article className="space-y-8">
            <header className="space-y-2">
              <h1 className="font-sans text-2xl sm:text-3xl font-bold text-offwhite">{company}</h1>
              <p className="text-sm text-muted-light leading-relaxed">
                {rows.length} vessels in the balanced 2022–2025 EU MRV panel (fuel per nautical mile,
                ≥{panel.meta.hours_floor} hours at sea each year). Sorted by gap versus segment
                median.
              </p>
            </header>

            <div className="overflow-x-auto rounded-card border border-white/10">
              <table className="w-full text-sm text-left">
                <thead className="text-xs uppercase tracking-wide text-muted border-b border-white/10">
                  <tr>
                    <th className="px-3 py-2">Vessel</th>
                    <th className="px-3 py-2">IMO</th>
                    <th className="px-3 py-2">Segment</th>
                    <th className="px-3 py-2">Own Δ</th>
                    <th className="px-3 py-2">Segment Δ</th>
                    <th className="px-3 py-2">Gap</th>
                    <th className="px-3 py-2">Hours Δ</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.imo} className="border-b border-white/5">
                      <td className="px-3 py-2">
                        <Link
                          href={`/${loc}/mrv-check/${row.imo}`}
                          className="text-offwhite underline-offset-2 hover:underline"
                        >
                          {row.vessel}
                        </Link>
                      </td>
                      <td className="px-3 py-2 text-muted">
                        <Link href={`/${loc}/mrv-check/${row.imo}`} className="hover:text-cyan">
                          {row.imo}
                        </Link>
                      </td>
                      <td className="px-3 py-2 text-muted">{row.segment}</td>
                      <td className="px-3 py-2">{fmtPct(row.own_change_pct)}</td>
                      <td className="px-3 py-2">{fmtPct(row.segment_median_pct)}</td>
                      <td className={`px-3 py-2 ${row.gap_pct < 0 ? "text-cyan" : ""}`}>
                        {fmtPct(row.gap_pct)}
                      </td>
                      <td className="px-3 py-2">{fmtPct(row.hours_change_pct)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-muted max-w-2xl leading-relaxed">
              Source: {panel.meta.source} ({panel.meta.thetis_cache_label}). Figures are panel
              published values; public data cannot separate fouling, engine condition, and operating
              pattern.
            </p>

            <p className="text-sm">
              <Link href={`/${loc}/mrv-check`} className="text-cyan underline underline-offset-2">
                ← Search another vessel
              </Link>
            </p>
          </article>
        </Section>
      </main>
      <Footer />
    </>
  );
}
