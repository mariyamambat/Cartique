import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiOutlineCheckCircle } from 'react-icons/hi'
import OrderSummaryCard from '../components/orders/OrderSummaryCard'
import { useOrders } from '../hooks/useOrders'

export default function OrdersPage() {
  const { orders } = useOrders()
  const location = useLocation()
  const navigate = useNavigate()
  const justPlacedId = location.state?.justPlacedId
  const [bannerVisible, setBannerVisible] = useState(Boolean(justPlacedId))

  const dismissBanner = () => {
    setBannerVisible(false)
    navigate('/orders', { replace: true, state: {} })
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          My orders
        </h1>
        <p className="mt-2 text-slate-600">
          Review past purchases and open an order for line items and totals.
        </p>
      </div>

      {bannerVisible && justPlacedId ? (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-900"
          role="status"
        >
          <div className="flex items-center gap-3">
            <HiOutlineCheckCircle className="h-6 w-6 shrink-0" aria-hidden />
            <p className="text-sm font-medium">
              Order confirmed — thank you! Your order is saved below.
            </p>
          </div>
          <button
            type="button"
            onClick={dismissBanner}
            className="text-sm font-medium text-emerald-800 underline hover:no-underline"
          >
            Dismiss
          </button>
        </motion.div>
      ) : null}

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center text-slate-600">
          <p>No orders yet.</p>
          <Link
            to="/products"
            className="mt-4 inline-block font-medium text-sky-600 hover:underline"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {orders.map((order, i) => (
            <OrderSummaryCard key={order.id} order={order} index={i} />
          ))}
        </div>
      )}
    </motion.div>
  )
}
