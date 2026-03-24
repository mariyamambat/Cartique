import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { formatCurrency } from '../../utils/helpers'

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart()
  const lineTotal = Number(item.price) * Number(item.quantity)

  return (
    <motion.li
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
    >
      <Link
        to={`/products/${item.productId}`}
        className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100"
      >
        <img
          src={item.image}
          alt=""
          className="h-full w-full object-contain p-2"
        />
      </Link>
      <div className="min-w-0 flex-1">
        <Link
          to={`/products/${item.productId}`}
          className="font-semibold text-slate-900 hover:text-sky-700"
        >
          {item.title}
        </Link>
        <p className="mt-1 text-sm capitalize text-slate-500">
          {item.category?.replace(/'/g, '’')}
        </p>
        <p className="mt-2 text-sm text-slate-600">
          {formatCurrency(item.price)} each
        </p>
      </div>
      <div className="flex flex-col items-start gap-3 sm:items-end">
        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor={`qty-${item.productId}`}>
            Quantity
          </label>
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-lg transition hover:bg-slate-50"
            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <input
            id={`qty-${item.productId}`}
            type="number"
            min={1}
            value={item.quantity}
            onChange={(e) =>
              updateQuantity(item.productId, Number(e.target.value))
            }
            className="w-14 rounded-lg border border-slate-200 py-1.5 text-center text-sm"
          />
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-lg transition hover:bg-slate-50"
            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <p className="text-sm font-semibold text-slate-900">
          Line: {formatCurrency(lineTotal)}
        </p>
        <button
          type="button"
          onClick={() => removeFromCart(item.productId)}
          className="text-sm font-medium text-red-600 transition hover:text-red-700"
        >
          Remove
        </button>
      </div>
    </motion.li>
  )
}
