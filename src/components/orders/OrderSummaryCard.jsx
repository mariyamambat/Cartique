import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { formatCurrency, formatOrderDate } from '../../utils/helpers'

function itemCount(items) {
  if (!items?.length) return 0
  return items.reduce((n, i) => n + Number(i.quantity), 0)
}

function statusStyle(status) {
  switch (status) {
    case 'Processing':
      return 'bg-amber-100 text-amber-900 ring-amber-200'
    case 'Delivered':
      return 'bg-emerald-100 text-emerald-900 ring-emerald-200'
    default:
      return 'bg-sky-100 text-sky-900 ring-sky-200'
  }
}

export default function OrderSummaryCard({ order, index = 0 }) {
  const count = itemCount(order.items)
  const shortId = order.id.slice(0, 8)

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, delay: Math.min(index * 0.05, 0.35) }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Order
          </p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900">
            {shortId}…
          </p>
          <p className="mt-2 text-sm text-slate-600">
            {formatOrderDate(order.date)}
          </p>
        </div>
        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${statusStyle(order.status)}`}
        >
          {order.status}
        </span>
      </div>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-t border-slate-100 pt-4">
        <div>
          <p className="text-xs text-slate-500">Items</p>
          <p className="text-lg font-semibold text-slate-900">{count}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-500">Total</p>
          <p className="text-lg font-semibold text-slate-900">
            {formatCurrency(order.total)}
          </p>
        </div>
      </div>
      <Link
        to={`/orders/${order.id}`}
        className="mt-4 inline-flex text-sm font-medium text-sky-600 hover:underline"
      >
        View details
      </Link>
    </motion.article>
  )
}
