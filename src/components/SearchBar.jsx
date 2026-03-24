export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search products…',
  className = '',
}) {
  return (
    <label className={`block ${className}`}>
      <span className="sr-only">Search</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
      />
    </label>
  )
}
