function formatTabLabel(category) {
  if (!category) return 'All products'
  return category.replace(/'/g, '’').replace(/\b\w/g, (c) => c.toUpperCase())
}

/**
 * Category navigation tabs (PRD: All + live API categories). Syncs with filter state.
 */
export default function CategoryTabs({ categories, categoryId, onCategoryChange }) {
  return (
    <div
      className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      role="tablist"
      aria-label="Product categories"
    >
      <button
        type="button"
        role="tab"
        aria-selected={!categoryId}
        onClick={() => onCategoryChange('')}
        className={[
          'shrink-0 rounded-full px-4 py-2 text-sm font-medium transition',
          !categoryId
            ? 'bg-slate-900 text-white shadow-sm'
            : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50',
        ].join(' ')}
      >
        {formatTabLabel('')}
      </button>
      {categories.map((c) => (
        <button
          key={c}
          type="button"
          role="tab"
          aria-selected={categoryId === c}
          onClick={() => onCategoryChange(c)}
          className={[
            'shrink-0 rounded-full px-4 py-2 text-sm font-medium transition',
            categoryId === c
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50',
          ].join(' ')}
        >
          {formatTabLabel(c)}
        </button>
      ))}
    </div>
  )
}
