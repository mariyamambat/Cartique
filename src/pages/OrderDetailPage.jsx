import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import OrderLineList from '../components/orders/OrderLineList'
import { useOrders } from '../hooks/useOrders'
import { formatCurrency, formatOrderDate } from '../utils/helpers'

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

export default function OrderDetailPage() {
  const { id } = useParams()
  const { getOrderById } = useOrders()
  const order = id ? getOrderById(id) : null

  if (!order) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-slate-600">Order not found.</p>
        <Link
          to="/orders"
          className="mt-4 inline-block font-medium text-sky-600 hover:underline"
        >
          Back to my orders
        </Link>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="space-y-8"
    >
      <div>
        <Link
          to="/orders"
          className="text-sm font-medium text-sky-600 hover:underline"
        >
          ← My orders
        </Link>
        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">
              Order details
            </h1>
            <p className="mt-1 font-mono text-sm text-slate-600">{order.id}</p>
            <p className="mt-2 text-sm text-slate-600">
              {formatOrderDate(order.date)}
            </p>
          </div>
          <span
            className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ring-1 ${statusStyle(order.status)}`}
          >
            {order.status}
          </span>
        </div>
        {order.customer ? (
          <p className="mt-4 text-sm text-slate-600">
            {order.customer.name}
            {order.customer.email ? ` · ${order.customer.email}` : null}
          </p>
        ) : null}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Items</h2>
        <div className="mt-4">
          <OrderLineList items={order.items} />
        </div>
        <div className="mt-6 border-t border-slate-200 pt-4 text-right">
          <p className="text-sm text-slate-500">Order total</p>
          <p className="text-2xl font-semibold text-slate-900">
            {formatCurrency(order.total)}
          </p>
        </div>
      </div>
    </motion.div>
  )
}
