import Link from "next/link";
import {
  MRV_YEARS,
  MrvVessel,
  companyToSlug,
  fmtNum,
  fmtPct,
  loadMrvPanel,
  vesselsForCompany,
  type YearKey,
} from "../../lib/mrv-panel";
import AshfiDemoForm from "./sections/AshfiDemoForm";

function KgNmChart({ vessel }: { vessel: MrvVessel }) {
  const w = 560;
  const h = 220;
  const pad = { t: 16, r: 16, b: 36, l: 44 };
  const innerW = w - pad.l - pad.r;
  const innerH = h - pad.t - pad.b;

  const vesselPts = MRV_YEARS.map((y) => vessel.kgnm_by_year[y]).filter(
    (v): v is number => v != null && Number.isFinite(v),
  );
  const medPts = MRV_YEARS.map((y) => vessel.segment_median_kgnm_by_year[y]).filter(
    (v): v is number => v != null && Number.isFinite(v),
  );
  const all = [...vesselPts, ...medPts];
  if (all.length < 2) {
    return <p className="text-sm text-muted">Not enough yearly points to chart.</p>;
  }
  const minY = Math.min(...all) * 0.92;
  const maxY = Math.max(...all) * 1.08;
  const x = (i: number) => pad.l + (i / (MRV_YEARS.length - 1)) * innerW;
  const y = (v: number) => pad.t + ((maxY - v) / (maxY - minY || 1)) * innerH;

  const pathFor = (getter: (y: YearKey) => number | null) => {
    const parts: string[] = [];
    MRV_YEARS.forEach((yr, i) => {
      const val = getter(yr);
      if (val == null || !Number.isFinite(val)) return;
      parts.push(`${parts.length ? "L" : "M"} ${x(i).toFixed(1)} ${y(val).toFixed(1)}`);
    });
    return parts.join(" ");
  };

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="w-full h-auto"
      role="img"
      aria-label={`${vessel.vessel} fuel per mile 2022 to 2025 versus segment median`}
    >
      {[0, 0.5, 1].map((t) => {
        const vv = maxY - t * (maxY - minY);
        const yy = y(vv);
        return (
          <g key={t}>
            <line x1={pad.l} x2={w - pad.r} y1={yy} y2={yy} stroke="rgba(255,255,255,0.08)" />
            <text x={pad.l - 8} y={yy + 4} textAnchor="end" fill="#9CA3AF" fontSize="11">
              {vv.toFixed(0)}
            </text>
          </g>
        );
      })}
      {MRV_YEARS.map((yr, i) => (
        <text key={yr} x={x(i)} y={h - 12} textAnchor="middle" fill="#9CA3AF" fontSize="11">
          {yr}
        </text>
      ))}
      <path
        d={pathFor((yr) => vessel.segment_median_kgnm_by_year[yr])}
        fill="none"
        stroke="#6B7280"
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <path
        d={pathFor((yr) => vessel.kgnm_by_year[yr])}
        fill="none"
        stroke="#00D4FF"
        strokeWidth="2.5"
      />
      {MRV_YEARS.map((yr, i) => {
        const val = vessel.kgnm_by_year[yr];
        if (val == null) return null;
        return <circle key={yr} cx={x(i)} cy={y(val)} r="3.5" fill="#00D4FF" />;
      })}
    </svg>
  );
}

export default function MrvVesselView({
  vessel,
  locale,
  showFleetPreview = true,
}: {
  vessel: MrvVessel;
  locale: string;
  showFleetPreview?: boolean;
}) {
  const panel = loadMrvPanel();
  const better = vessel.gap_pct < 0;
  const hoursDown = vessel.hours_change_pct < 0;
  const usd = vessel.excess_tonnes_year * (panel.meta.default_bunker_usd_t || 690);
  const fleetSlug = companyToSlug(vessel.company_mrv);
  const fleetCount = panel.by_company[vessel.company_mrv]?.length || 0;
  const fleetPreview = showFleetPreview ? vesselsForCompany(vessel.company_mrv).slice(0, 8) : [];

  return (
    <article className="space-y-8">
      <header className="space-y-2">
        <h1 className="font-sans text-2xl sm:text-3xl font-bold text-offwhite">
          {vessel.vessel}{" "}
          <span className="text-muted font-normal text-lg">IMO {vessel.imo}</span>
        </h1>
        <p className="text-sm text-muted">
          {vessel.company_mrv} · {vessel.segment} · peer n = {vessel.peer_n}
        </p>
        <p className={`text-sm leading-relaxed ${better ? "text-cyan" : "text-muted-light"}`}>
          {better
            ? "This vessel improved relative to the segment median on fuel per nautical mile (2022→2025)."
            : "This vessel used more fuel per nautical mile than the segment median change would imply (2022→2025)."}
        </p>
      </header>

      <section className="rounded-card border border-white/10 bg-white/[0.03] p-4 sm:p-6" aria-labelledby="kgnm-chart">
        <h2 id="kgnm-chart" className="sr-only">
          Fuel per nautical mile chart
        </h2>
        <div className="flex flex-wrap gap-4 text-xs text-muted mb-3">
          <span className="inline-flex items-center gap-2">
            <span className="w-6 border-t-2 border-cyan inline-block" /> Vessel kg/nm
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-6 border-t-2 border-dashed border-[#6B7280] inline-block" /> Segment
            median kg/nm
          </span>
        </div>
        <KgNmChart vessel={vessel} />
        <p className="mt-2 text-xs text-muted">
          {vessel.kgnm_2022.toFixed(1)} → {vessel.kgnm_2025.toFixed(1)} kg per nautical mile
        </p>
        <ul className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-muted">
          {MRV_YEARS.map((y) => (
            <li key={y}>
              {y}: vessel {vessel.kgnm_by_year[y] ?? "—"} · median{" "}
              {vessel.segment_median_kgnm_by_year[y] ?? "—"}
            </li>
          ))}
        </ul>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4" aria-label="Change metrics">
        <div className="rounded-card border border-white/10 p-4">
          <p className="text-xs uppercase tracking-wide text-muted mb-1">Vessel change</p>
          <p className="text-2xl font-bold text-offwhite">{fmtPct(vessel.own_change_pct)}</p>
        </div>
        <div className="rounded-card border border-white/10 p-4">
          <p className="text-xs uppercase tracking-wide text-muted mb-1">Segment median</p>
          <p className="text-2xl font-bold text-offwhite">{fmtPct(vessel.segment_median_pct)}</p>
        </div>
        <div className="rounded-card border border-white/10 p-4">
          <p className="text-xs uppercase tracking-wide text-muted mb-1">Gap vs median</p>
          <p className={`text-2xl font-bold ${better ? "text-cyan" : "text-offwhite"}`}>
            {fmtPct(vessel.gap_pct)}
          </p>
        </div>
      </section>

      <section className="rounded-card border border-white/10 bg-white/[0.03] p-5 space-y-3 max-w-2xl">
        <p className="text-sm text-muted-light">
          {vessel.excess_tonnes_year >= 0 ? "Excess" : "Saved"} fuel vs segment-implied path:{" "}
          <strong className="text-offwhite">
            {fmtNum(Math.abs(vessel.excess_tonnes_year), 0)} t/year
          </strong>{" "}
          ·{" "}
          <strong className="text-offwhite">
            {usd >= 0 ? "" : "−"}USD {fmtNum(Math.abs(usd), 0)}/year
          </strong>{" "}
          at USD {panel.meta.default_bunker_usd_t}/t VLSFO.
        </p>
        <p className="text-xs text-muted">{panel.meta.bunker_note}</p>
        <p className="text-xs text-muted">
          Compared with {vessel.peer_n} peer vessels ({vessel.segment}) in the same balanced panel.
          2025 distance used: {fmtNum(vessel.distance_2025_nm, 0)} nm.
        </p>
      </section>

      <section className="space-y-2 max-w-2xl">
        <p className="text-sm text-muted-light">
          Hours at sea change (2022→2025):{" "}
          <strong className="text-offwhite">{fmtPct(vessel.hours_change_pct)}</strong>
        </p>
        {hoursDown ? (
          <p className="text-sm text-signal leading-relaxed border border-signal/30 bg-signal/10 rounded-card px-4 py-3">
            Hours at sea fell. Less sea time often means a higher share of manoeuvring and port
            approaches per mile, which raises kg/nm on its own. Treat the intensity change as a
            ceiling, not a finding about condition.
          </p>
        ) : null}
      </section>

      <section className="max-w-2xl space-y-2 text-sm text-muted-light leading-relaxed">
        <p>Three possible causes:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Hull and propeller fouling</li>
          <li>Main engine condition</li>
          <li>A change in the operating pattern</li>
        </ul>
        <p>
          Public MRV data cannot separate the three. Separating them needs a few lines from your own
          records.
        </p>
      </section>

      {fleetCount > 1 ? (
        <p className="text-sm">
          <Link
            href={`/${locale}/mrv-check/fleet/${fleetSlug}`}
            className="text-cyan underline underline-offset-2"
          >
            This company has {fleetCount} ships in the panel — view all
          </Link>
        </p>
      ) : null}

      {fleetPreview.length > 1 ? (
        <section className="overflow-x-auto rounded-card border border-white/10" aria-label="Fleet peers">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase tracking-wide text-muted border-b border-white/10">
              <tr>
                <th className="px-3 py-2">Vessel</th>
                <th className="px-3 py-2">IMO</th>
                <th className="px-3 py-2">Own Δ</th>
                <th className="px-3 py-2">Gap</th>
              </tr>
            </thead>
            <tbody>
              {fleetPreview.map((row) => (
                <tr key={row.imo} className="border-b border-white/5">
                  <td className="px-3 py-2">
                    <Link
                      href={`/${locale}/mrv-check/${row.imo}`}
                      className={row.imo === vessel.imo ? "text-cyan" : "text-offwhite underline-offset-2 hover:underline"}
                    >
                      {row.vessel}
                    </Link>
                  </td>
                  <td className="px-3 py-2 text-muted">{row.imo}</td>
                  <td className="px-3 py-2">{fmtPct(row.own_change_pct)}</td>
                  <td className="px-3 py-2">{fmtPct(row.gap_pct)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : null}

      <section id="mrv-demo-form" className="border-t border-white/10 pt-10 max-w-xl">
        <p className="text-sm text-muted-light mb-6 leading-relaxed">
          A few lines from your own records are enough to separate fouling, engine condition, and
          operating pattern for this vessel.
        </p>
        <AshfiDemoForm
          key={vessel.imo}
          locale={locale === "tr" ? "tr" : "en"}
          compactHeadline
          prefill={{
            imo: vessel.imo,
            company: vessel.company_mrv,
            vessel_name: vessel.vessel,
          }}
        />
      </section>

      <details className="max-w-2xl text-sm text-muted-light leading-relaxed border border-white/10 rounded-card p-4">
        <summary className="cursor-pointer text-offwhite font-medium">Method and sources</summary>
        <div className="mt-4 space-y-3">
          <p>
            <strong className="text-offwhite">Source:</strong> {panel.meta.source}. Publication
            label: {panel.meta.thetis_cache_label}.
          </p>
          <p>{panel.meta.panel_rule}</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Own change = kg/nm 2025 ÷ kg/nm 2022 − 1</li>
            <li>
              Segment median = median of own changes in the same vessel type on this panel (n ≥ 30)
            </li>
            <li>Gap = own change − segment median</li>
            <li>
              Distance 2025 = fuel tonnes × 1000 ÷ kg/nm (when distance is not published as a column)
            </li>
            <li>
              Excess tonnes = (kg/nm 2025 − kg/nm 2022 × (1 + segment median)) × distance ÷ 1000
            </li>
            <li>Annual USD = excess tonnes × VLSFO price (default 690)</li>
          </ul>
          <p>
            <Link href={`/${locale}/privacy`} className="text-cyan underline">
              Privacy notice
            </Link>
            . Looking up a vessel does not require an account.
          </p>
        </div>
      </details>

      <p className="text-sm">
        <Link href={`/${locale}/mrv-check`} className="text-cyan underline underline-offset-2">
          ← Search another vessel
        </Link>
      </p>
    </article>
  );
}
