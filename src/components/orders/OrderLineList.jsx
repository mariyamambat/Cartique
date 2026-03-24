import { formatCurrency } from '../../utils/helpers'

export default function OrderLineList({ items }) {
  if (!items?.length) return null
  return (
    <ul className="divide-y divide-slate-100">
      {items.map((item) => {
        const line = Number(item.price) * Number(item.quantity)
        return (
          <li
            key={`${item.productId}-${item.title}`}
            className="flex flex-wrap items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
          >
            <div className="min-w-0">
              <p className="font-medium text-slate-900">{item.title}</p>
              <p className="mt-0.5 text-sm text-slate-500">
                {formatCurrency(item.price)} × {item.quantity}
              </p>
            </div>
            <p className="shrink-0 font-semibold text-slate-900">
              {formatCurrency(line)}
            </p>
          </li>
        )
      })}
    </ul>
  )
}
