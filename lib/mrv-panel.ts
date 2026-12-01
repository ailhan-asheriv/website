import { readFileSync } from "fs";
import { join } from "path";

export type YearKey = "2022" | "2023" | "2024" | "2025";

export type MrvVessel = {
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

export type MrvPanelMeta = {
  n: number;
  thetis_cache_label: string;
  hours_floor: number;
  default_bunker_usd_t: number;
  bunker_note: string;
  panel_rule: string;
  improving_demo_imo?: string;
  source: string;
};

export type MrvPanel = {
  meta: MrvPanelMeta;
  vessels: MrvVessel[];
  by_company: Record<string, string[]>;
};

export const MRV_YEARS: YearKey[] = ["2022", "2023", "2024", "2025"];

let cached: MrvPanel | null = null;
let byImoCache: Map<string, MrvVessel> | null = null;
let companySlugToName: Map<string, string> | null = null;
let companyNameToSlug: Map<string, string> | null = null;

function panelPath() {
  return join(process.cwd(), "data", "mrv-panel-3555.json");
}

export function loadMrvPanel(): MrvPanel {
  if (cached) return cached;
  const raw = readFileSync(panelPath(), "utf8");
  cached = JSON.parse(raw) as MrvPanel;
  return cached;
}

export function getVesselByImo(imo: string): MrvVessel | undefined {
  const panel = loadMrvPanel();
  if (!byImoCache) {
    byImoCache = new Map(panel.vessels.map((v) => [v.imo, v]));
  }
  return byImoCache.get(imo);
}

export function slugifyCompany(name: string): string {
  const s = name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return s || "company";
}

function ensureCompanySlugs() {
  if (companySlugToName && companyNameToSlug) return;
  const panel = loadMrvPanel();
  const companies = Object.keys(panel.by_company).sort((a, b) =>
    a.localeCompare(b),
  );
  const baseGroups = new Map<string, string[]>();
  for (const name of companies) {
    const base = slugifyCompany(name);
    const list = baseGroups.get(base) || [];
    list.push(name);
    baseGroups.set(base, list);
  }
  companySlugToName = new Map();
  companyNameToSlug = new Map();
  for (const [base, names] of baseGroups) {
    names.sort((a, b) => a.localeCompare(b));
    names.forEach((name, i) => {
      const slug = i === 0 ? base : `${base}-${i + 1}`;
      companySlugToName!.set(slug, name);
      companyNameToSlug!.set(name, slug);
    });
  }
}

export function companyToSlug(company: string): string {
  ensureCompanySlugs();
  return companyNameToSlug!.get(company) || slugifyCompany(company);
}

export function slugToCompany(slug: string): string | undefined {
  ensureCompanySlugs();
  return companySlugToName!.get(slug);
}

export function listCompanySlugs(): string[] {
  ensureCompanySlugs();
  return Array.from(companySlugToName!.keys());
}

export function vesselsForCompany(company: string): MrvVessel[] {
  const panel = loadMrvPanel();
  const imos = panel.by_company[company] || [];
  return imos
    .map((imo) => getVesselByImo(imo))
    .filter((v): v is MrvVessel => Boolean(v))
    .sort((a, b) => b.gap_pct - a.gap_pct);
}

function normName(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

/** Resolve IMO digits or vessel name to a panel vessel. */
export function resolveMrvQuery(raw: string): MrvVessel | null {
  const q = raw.trim();
  if (!q) return null;
  const digits = q.replace(/\D/g, "");
  if (digits.length >= 7) {
    const imo = digits.slice(-7);
    return getVesselByImo(imo) || null;
  }
  const panel = loadMrvPanel();
  const nq = normName(q);
  const hits = panel.vessels.filter((v) => normName(v.vessel).includes(nq));
  if (hits.length === 0) return null;
  const exact = hits.find((v) => normName(v.vessel) === nq);
  return exact || hits[0];
}

export function fmtPct(n: number) {
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toFixed(1)}%`;
}

export function fmtNum(n: number, digits = 0) {
  return n.toLocaleString("en-US", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  });
}

export function vesselPageTitle(v: MrvVessel) {
  return `${v.vessel} (IMO ${v.imo}) fuel per nautical mile 2022-2025 vs segment median`;
}

export function vesselPageDescription(v: MrvVessel) {
  const better = v.gap_pct < 0;
  const gap = fmtPct(v.gap_pct);
  return `${v.vessel} (IMO ${v.imo}), ${v.segment}: own change ${fmtPct(v.own_change_pct)}, segment median ${fmtPct(v.segment_median_pct)}, gap ${gap}. ${better ? "Better than" : "Above"} the segment median on EU MRV fuel per mile (2022–2025).`;
}
