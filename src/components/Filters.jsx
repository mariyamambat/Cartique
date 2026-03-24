import { PRICE_PRESETS, SORT_OPTIONS } from '../utils/product'

/**
 * Sidebar filters: price range + sort. Category selection uses CategoryTabs (PRD).
 */
export default function Filters({
  pricePresetId,
  onPricePresetChange,
  sort,
  onSortChange,
}) {
  return (
    <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Price
        </h2>
        <select
          value={pricePresetId}
          onChange={(e) => onPricePresetChange(e.target.value)}
          className="mt-3 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
        >
          {PRICE_PRESETS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Sort
        </h2>
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="mt-3 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
