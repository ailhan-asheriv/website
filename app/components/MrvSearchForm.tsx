"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

const inputClass =
  "w-full px-4 py-3 bg-white/[0.04] border border-white/10 text-white placeholder-[#6B7280] rounded-lg focus:border-cyan focus:outline-none focus:ring-1 focus:ring-cyan/30 transition-all text-sm";

/**
 * Hub search: prefers client navigation for snappy UX, but the surrounding
 * page also accepts ?q= via a plain GET form for no-JS crawlers/users.
 */
export default function MrvSearchForm({
  locale,
  initialQuery = "",
  panelCount,
}: {
  locale: string;
  initialQuery?: string;
  panelCount: number;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    router.push(`/${locale}/mrv-check?q=${encodeURIComponent(q)}`);
  };

  return (
    <form
      onSubmit={onSubmit}
      action={`/${locale}/mrv-check`}
      method="get"
      className="space-y-3 max-w-xl"
      role="search"
    >
      <label htmlFor="mrv-q" className="block text-xs font-medium text-muted uppercase tracking-wide">
        IMO number or vessel name
      </label>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          id="mrv-q"
          name="q"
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
        No account. No email for the lookup. {panelCount.toLocaleString("en-US")} vessels in the
        balanced panel.
      </p>
    </form>
  );
}
