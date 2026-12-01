"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AshfiDemoForm from "./sections/AshfiDemoForm";

type YearKey = "2022" | "2023" | "2024" | "2025";

type Vessel = {
  imo: string;
  vessel: string;
  company_mrv: string;
  segment: string;
  peer_n: number;
  kgnm_2022: number;
  kgnm_2025: number;
  own_change_pct: number;
  segment_median_pct: number;
  gap_pct: number;
  hours_change_pct: number;
  distance_2025_nm: number;
  excess_tonnes_year: number;
  annual_usd_at_690: number;
  kgnm_by_year: Record<YearKey, number | null>;
  segment_median_kgnm_by_year: Record<YearKey, number | null>;
};

type PanelPayload = {
  meta: {
    n: number;
    thetis_cache_label: string;
    hours_floor: number;
    default_bunker_usd_t: number;
    bunker_note: string;
    panel_rule: string;
    improving_demo_imo?: string;
    source: string;
  };
  vessels: Vessel[];
  by_company: Record<string, string[]>;
};

const YEARS: YearKey[] = ["2022", "2023", "2024", "2025"];

const inputClass =
  "w-full px-4 py-3 bg-white/[0.04] border border-white/10 text-white placeholder-[#6B7280] rounded-lg focus:border-cyan focus:outline-none focus:ring-1 focus:ring-cyan/30 transition-all text-sm";

function normName(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function fmtPct(n: number) {
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toFixed(1)}%`;
}

function fmtNum(n: number, digits = 0) {
  return n.toLocaleString("en-US", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  });
}

function KgNmChart({ vessel }: { vessel: Vessel }) {
  const w = 560;
  const h = 220;
  const pad = { t: 16, r: 16, b: 36, l: 44 };
  const innerW = w - pad.l - pad.r;
  const innerH = h - pad.t - pad.b;

  const vesselPts = YEARS.map((y) => vessel.kgnm_by_year[y]).filter(
    (v): v is number => v != null && Number.isFinite(v),
  );
  const medPts = YEARS.map((y) => vessel.segment_median_kgnm_by_year[y]).filter(
    (v): v is number => v != null && Number.isFinite(v),
  );
  const all = [...vesselPts, ...medPts];
  if (all.length < 2) {
    return <p className="text-sm text-muted">Not enough yearly points to chart.</p>;
  }
  const minY = Math.min(...all) * 0.92;
  const maxY = Math.max(...all) * 1.08;
  const x = (i: number) => pad.l + (i / (YEARS.length - 1)) * innerW;
  const y = (v: number) => pad.t + ((maxY - v) / (maxY - minY || 1)) * innerH;

  const pathFor = (getter: (y: YearKey) => number | null) => {
    const parts: string[] = [];
    YEARS.forEach((yr, i) => {
      const val = getter(yr);
      if (val == null || !Number.isFinite(val)) return;
      parts.push(`${parts.length ? "L" : "M"} ${x(i).toFixed(1)} ${y(val).toFixed(1)}`);
    });
    return parts.join(" ");
  };

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Fuel per mile 2022 to 2025">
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
      {YEARS.map((yr, i) => (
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
      {YEARS.map((yr, i) => {
        const val = vessel.kgnm_by_year[yr];
        if (val == null) return null;
        return <circle key={yr} cx={x(i)} cy={y(val)} r="3.5" fill="#00D4FF" />;
      })}
    </svg>
  );
}

export default function MrvCheckClient({ locale }: { locale: string }) {
  const [panel, setPanel] = useState<PanelPayload | null>(null);
  const [loadError, setLoadError] = useState("");
  const [query, setQuery] = useState("");
  const [selectedImo, setSelectedImo] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [fleetCompany, setFleetCompany] = useState<string | null>(null);
  const [bunker, setBunker] = useState(690);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/data/mrv-panel-3555.json");
        if (!res.ok) throw new Error("Failed to load panel");
        const body = (await res.json()) as PanelPayload;
        if (!cancelled) {
          setPanel(body);
          setBunker(body.meta.default_bunker_usd_t || 690);
        }
      } catch {
        if (!cancelled) setLoadError("Could not load the MRV panel data.");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const byImo = useMemo(() => {
    const map = new Map<string, Vessel>();
    if (!panel) return map;
    for (const v of panel.vessels) map.set(v.imo, v);
    return map;
  }, [panel]);

  const selected = selectedImo ? byImo.get(selectedImo) || null : null;

  const fleetRows = useMemo(() => {
    if (!panel || !fleetCompany) return [];
    const imos = panel.by_company[fleetCompany] || [];
    return imos
      .map((imo) => byImo.get(imo))
      .filter((v): v is Vessel => Boolean(v))
      .sort((a, b) => b.gap_pct - a.gap_pct);
  }, [panel, fleetCompany, byImo]);

  const runSearch = (raw: string) => {
    if (!panel) return;
    const q = raw.trim();
    setNotFound(false);
    setFleetCompany(null);
    if (!q) {
      setSelectedImo(null);
      return;
    }
    const digits = q.replace(/\D/g, "");
    if (digits.length >= 7) {
      const imo = digits.slice(-7);
      if (byImo.has(imo)) {
        setSelectedImo(imo);
        return;
      }
      setSelectedImo(null);
      setNotFound(true);
      return;
    }
    const nq = normName(q);
    const hits = panel.vessels.filter((v) => normName(v.vessel).includes(nq));
    if (hits.length === 1) {
      setSelectedImo(hits[0].imo);
      return;
    }
    if (hits.length > 1) {
      // Prefer exact name match, else first alphabetical
      const exact = hits.find((v) => normName(v.vessel) === nq);
      setSelectedImo((exact || hits[0]).imo);
      return;
    }
    setSelectedImo(null);
    setNotFound(true);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    runSearch(query);
  };

  const usd =
    selected && Number.isFinite(selected.excess_tonnes_year)
      ? selected.excess_tonnes_year * bunker
      : null;
  const better = selected ? selected.gap_pct < 0 : false;
  const hoursDown = selected ? selected.hours_change_pct < 0 : false;

  return (
    <div className="space-y-10">
      {locale === "tr" ? (
        <p className="text-sm text-muted">
          Bu araç şimdilik İngilizce. / This tool is in English for now.
        </p>
      ) : null}

      <form onSubmit={onSubmit} className="space-y-3 max-w-xl">
        <label htmlFor="mrv-q" className="block text-xs font-medium text-muted uppercase tracking-wide">
          IMO number or vessel name
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="mrv-q"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. 9310355 or OLYMPUS"
            className={inputClass}
            autoComplete="off"
          />
          <button type="submit" className="btn-primary sm:w-auto w-full shrink-0">
            Check
          </button>
        </div>
        <p className="text-xs text-muted">
          No account. No email for the lookup. {panel ? `${fmtNum(panel.meta.n)} vessels in the balanced panel.` : "Loading panel…"}
        </p>
        {loadError ? <p className="text-sm text-signal">{loadError}</p> : null}
      </form>

      {notFound ? (
        <div className="rounded-card border border-white/10 bg-white/[0.03] p-5 space-y-3 max-w-2xl">
          <h2 className="font-sans text-xl font-bold text-offwhite">Not in the four-year panel</h2>
          <p className="text-sm text-muted-light leading-relaxed">
            This vessel is not in the balanced 2022–2025 panel. Common reasons: missing fuel-per-mile
            in one of the four THETIS-MRV years, or fewer than {panel?.meta.hours_floor ?? 1250} hours
            at sea in at least one of those years. The panel only includes ships with complete,
            comparable intensity data across all four reporting years.
          </p>
        </div>
      ) : null}

      {selected ? (
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="font-sans text-2xl sm:text-3xl font-bold text-offwhite">
              {selected.vessel}{" "}
              <span className="text-muted font-normal text-lg">IMO {selected.imo}</span>
            </h2>
            <p className="text-sm text-muted">
              {selected.company_mrv} · {selected.segment} · peer n = {selected.peer_n}
            </p>
            <p className={`text-sm leading-relaxed ${better ? "text-cyan" : "text-muted-light"}`}>
              {better
                ? "This vessel improved relative to the segment median on fuel per nautical mile (2022→2025)."
                : "This vessel used more fuel per nautical mile than the segment median change would imply (2022→2025)."}
            </p>
          </div>

          <div className="rounded-card border border-white/10 bg-white/[0.03] p-4 sm:p-6">
            <div className="flex flex-wrap gap-4 text-xs text-muted mb-3">
              <span className="inline-flex items-center gap-2">
                <span className="w-6 border-t-2 border-cyan inline-block" /> Vessel kg/nm
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-6 border-t-2 border-dashed border-[#6B7280] inline-block" />{" "}
                Segment median kg/nm
              </span>
            </div>
            <KgNmChart vessel={selected} />
            <p className="mt-2 text-xs text-muted">
              {selected.kgnm_2022.toFixed(1)} → {selected.kgnm_2025.toFixed(1)} kg per nautical mile
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-card border border-white/10 p-4">
              <p className="text-xs uppercase tracking-wide text-muted mb-1">Vessel change</p>
              <p className="text-2xl font-bold text-offwhite">{fmtPct(selected.own_change_pct)}</p>
            </div>
            <div className="rounded-card border border-white/10 p-4">
              <p className="text-xs uppercase tracking-wide text-muted mb-1">Segment median</p>
              <p className="text-2xl font-bold text-offwhite">{fmtPct(selected.segment_median_pct)}</p>
            </div>
            <div className="rounded-card border border-white/10 p-4">
              <p className="text-xs uppercase tracking-wide text-muted mb-1">Gap vs median</p>
              <p className={`text-2xl font-bold ${better ? "text-cyan" : "text-offwhite"}`}>
                {fmtPct(selected.gap_pct)}
              </p>
            </div>
          </div>

          <div className="rounded-card border border-white/10 bg-white/[0.03] p-5 space-y-4 max-w-2xl">
            <div className="flex flex-col sm:flex-row sm:items-end gap-3">
              <div className="flex-1">
                <label htmlFor="bunker" className="block text-xs font-medium text-muted uppercase tracking-wide mb-2">
                  VLSFO price (USD/t)
                </label>
                <input
                  id="bunker"
                  type="number"
                  min={100}
                  step={10}
                  value={bunker}
                  onChange={(e) => setBunker(Number(e.target.value) || 0)}
                  className={inputClass}
                />
              </div>
              <p className="text-xs text-muted sm:pb-3">{panel?.meta.bunker_note}</p>
            </div>
            <p className="text-sm text-muted-light">
              {selected.excess_tonnes_year >= 0 ? "Excess" : "Saved"} fuel vs segment-implied path:{" "}
              <strong className="text-offwhite">
                {fmtNum(Math.abs(selected.excess_tonnes_year), 0)} t/year
              </strong>
              {usd != null ? (
                <>
                  {" "}
                  ·{" "}
                  <strong className="text-offwhite">
                    {usd >= 0 ? "" : "−"}USD {fmtNum(Math.abs(usd), 0)}/year
                  </strong>
                </>
              ) : null}
            </p>
            <p className="text-xs text-muted">
              Compared with {selected.peer_n} peer vessels ({selected.segment}) in the same balanced
              panel. 2025 distance used: {fmtNum(selected.distance_2025_nm, 0)} nm.
            </p>
          </div>

          <div className="space-y-2 max-w-2xl">
            <p className="text-sm text-muted-light">
              Hours at sea change (2022→2025): <strong className="text-offwhite">{fmtPct(selected.hours_change_pct)}</strong>
            </p>
            {hoursDown ? (
              <p className="text-sm text-signal leading-relaxed border border-signal/30 bg-signal/10 rounded-card px-4 py-3">
                Hours at sea fell. Less sea time often means a higher share of manoeuvring and port
                approaches per mile, which raises kg/nm on its own. Treat the intensity change as a
                ceiling, not a finding about condition.
              </p>
            ) : null}
          </div>

          <div className="max-w-2xl space-y-2 text-sm text-muted-light leading-relaxed">
            <p>Three possible causes:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Hull and propeller fouling</li>
              <li>Main engine condition</li>
              <li>A change in the operating pattern</li>
            </ul>
            <p>
              Public MRV data cannot separate the three. Separating them needs a few lines from your
              own records.
            </p>
          </div>

          {(panel?.by_company[selected.company_mrv]?.length || 0) > 1 ? (
            <div>
              <button
                type="button"
                className="text-cyan text-sm underline underline-offset-2"
                onClick={() => setFleetCompany(selected.company_mrv)}
              >
                This company has {panel!.by_company[selected.company_mrv].length} ships in the panel —
                view all
              </button>
            </div>
          ) : null}

          {fleetCompany === selected.company_mrv && fleetRows.length > 0 ? (
            <div className="overflow-x-auto rounded-card border border-white/10">
              <table className="w-full text-sm text-left">
                <thead className="text-xs uppercase tracking-wide text-muted border-b border-white/10">
                  <tr>
                    <th className="px-3 py-2">Vessel</th>
                    <th className="px-3 py-2">IMO</th>
                    <th className="px-3 py-2">Own Δ</th>
                    <th className="px-3 py-2">Gap</th>
                    <th className="px-3 py-2">Hours Δ</th>
                  </tr>
                </thead>
                <tbody>
                  {fleetRows.map((row) => (
                    <tr
                      key={row.imo}
                      className={`border-b border-white/5 cursor-pointer hover:bg-white/[0.04] ${
                        row.imo === selected.imo ? "bg-cyan/10" : ""
                      }`}
                      onClick={() => {
                        setSelectedImo(row.imo);
                        setQuery(row.imo);
                      }}
                    >
                      <td className="px-3 py-2 text-offwhite">{row.vessel}</td>
                      <td className="px-3 py-2 text-muted">{row.imo}</td>
                      <td className="px-3 py-2">{fmtPct(row.own_change_pct)}</td>
                      <td className="px-3 py-2">{fmtPct(row.gap_pct)}</td>
                      <td className="px-3 py-2">{fmtPct(row.hours_change_pct)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          <div id="mrv-demo-form" className="border-t border-white/10 pt-10 max-w-xl">
            <p className="text-sm text-muted-light mb-6 leading-relaxed">
              A few lines from your own records are enough to separate fouling, engine condition, and
              operating pattern for this vessel.
            </p>
            <AshfiDemoForm
              key={selected.imo}
              locale={locale === "tr" ? "tr" : "en"}
              compactHeadline
              prefill={{
                imo: selected.imo,
                company: selected.company_mrv,
                vessel_name: selected.vessel,
              }}
            />
          </div>
        </div>
      ) : null}

      <details className="max-w-2xl text-sm text-muted-light leading-relaxed border border-white/10 rounded-card p-4">
        <summary className="cursor-pointer text-offwhite font-medium">Method and sources</summary>
        <div className="mt-4 space-y-3">
          <p>
            <strong className="text-offwhite">Source:</strong> {panel?.meta.source || "EU THETIS-MRV"}.
            Publication label: {panel?.meta.thetis_cache_label || "2022–2025"}.
          </p>
          <p>{panel?.meta.panel_rule}</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Own change = kg/nm 2025 ÷ kg/nm 2022 − 1</li>
            <li>Segment median = median of own changes in the same vessel type on this panel (n ≥ 30)</li>
            <li>Gap = own change − segment median</li>
            <li>Distance 2025 = fuel tonnes × 1000 ÷ kg/nm (when distance is not published as a column)</li>
            <li>
              Excess tonnes = (kg/nm 2025 − kg/nm 2022 × (1 + segment median)) × distance ÷ 1000
            </li>
            <li>Annual USD = excess tonnes × VLSFO price (default 690)</li>
          </ul>
          <p>{panel?.meta.bunker_note}</p>
          <p>
            Privacy: the lookup runs in your browser against a static panel. Searching does not send
            your identity. Submitting the form below is optional and requires consent.{" "}
            <Link href={locale === "tr" ? "/tr/privacy" : "/en/privacy"} className="text-cyan underline">
              Privacy notice
            </Link>
          </p>
        </div>
      </details>
    </div>
  );
}
