export default function Loading({ label = 'Loading…' }) {
  return (
    <output className="flex items-center gap-2 text-sm text-slate-600" aria-live="polite">
      <span
        className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-sky-600"
        aria-hidden
      />
      {label}
    </output>
  )
}
