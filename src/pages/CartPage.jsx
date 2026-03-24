import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import CartItem from '../components/cart/CartItem'
import { useCart } from '../hooks/useCart'
import { formatCurrency, taxAmount, TAX_RATE } from '../utils/helpers'

export default function CartPage() {
  const { cartItems, subtotal } = useCart()
  const tax = taxAmount(subtotal, TAX_RATE)
  const total = subtotal + tax

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
        Cart
      </h1>

      {cartItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center text-slate-600">
          <p>Your cart is empty.</p>
          <Link
            to="/products"
            className="mt-4 inline-block font-medium text-sky-600 hover:underline"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <ul className="space-y-4">
            {cartItems.map((item) => (
              <CartItem key={item.productId} item={item} />
            ))}
          </ul>

          <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <h2 className="text-lg font-semibold text-slate-900">Summary</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <dt>Subtotal</dt>
                <dd className="font-medium text-slate-900">
                  {formatCurrency(subtotal)}
                </dd>
              </div>
              <div className="flex justify-between text-slate-600">
                <dt>Tax ({Math.round(TAX_RATE * 100)}%)</dt>
                <dd className="font-medium text-slate-900">
                  {formatCurrency(tax)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-semibold text-slate-900">
                <dt>Total</dt>
                <dd>{formatCurrency(total)}</dd>
              </div>
            </dl>
            <Link
              to="/checkout"
              className="mt-6 flex w-full items-center justify-center rounded-lg bg-slate-900 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              Checkout
            </Link>
          </aside>
        </div>
      )}
    </motion.div>
  )
}
