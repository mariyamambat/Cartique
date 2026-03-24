import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import * as yup from 'yup'
import { useCart } from '../hooks/useCart'
import { useOrders } from '../hooks/useOrders'
import {
  formatCurrency,
  taxAmount,
  TAX_RATE,
} from '../utils/helpers'

const schema = yup.object({
  name: yup
    .string()
    .required('Name is required')
    .min(2, 'At least 2 characters'),
  email: yup
    .string()
    .required('Email is required')
    .email('Enter a valid email'),
  address: yup
    .string()
    .required('Address is required')
    .min(5, 'Please enter a full address'),
})

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { cartItems, subtotal, clearCart } = useCart()
  const { placeOrder } = useOrders()
  const tax = taxAmount(subtotal, TAX_RATE)
  const total = subtotal + tax

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      address: '',
    },
  })

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 400))
    const orderId = placeOrder(cartItems, total, {
      customer: { name: data.name, email: data.email },
    })
    if (!orderId) {
      toast.error('Unable to place order. Please try again.')
      return
    }
    clearCart()
    reset()
    toast.success(`Order ${orderId.slice(0, 8)} placed — thank you!`)
    navigate('/orders', { replace: true, state: { justPlacedId: orderId } })
  }

  if (cartItems.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center text-slate-600">
        <p>Your cart is empty — add items before checkout.</p>
        <Link
          to="/products"
          className="mt-4 inline-block font-medium text-sky-600 hover:underline"
        >
          Shop products
        </Link>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-semibold text-slate-900">Checkout</h1>
        <p className="mt-2 text-sm text-slate-600">
          Enter your details to complete the order (demo only).
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-8 space-y-5"
          noValidate
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-800">
              Full name
            </label>
            <input
              id="name"
              autoComplete="name"
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
              {...register('name')}
            />
            {errors.name ? (
              <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-800"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
              {...register('email')}
            />
            {errors.email ? (
              <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="address"
              className="block text-sm font-medium text-slate-800"
            >
              Address
            </label>
            <textarea
              id="address"
              rows={3}
              autoComplete="street-address"
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
              {...register('address')}
            />
            {errors.address ? (
              <p className="mt-1 text-sm text-red-600">
                {errors.address.message}
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-slate-900 py-3 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.99]"
          >
            {isSubmitting ? 'Placing order…' : 'Place order'}
          </button>
        </form>
      </div>

      <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
        <h2 className="text-lg font-semibold text-slate-900">Order summary</h2>
        <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto text-sm">
          {cartItems.map((item) => (
            <li key={item.productId} className="flex justify-between gap-2">
              <span className="line-clamp-2 text-slate-700">{item.title}</span>
              <span className="shrink-0 font-medium text-slate-900">
                ×{item.quantity}
              </span>
            </li>
          ))}
        </ul>
        <dl className="mt-6 space-y-2 border-t border-slate-200 pt-4 text-sm">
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
          <div className="flex justify-between text-base font-semibold text-slate-900">
            <dt>Total</dt>
            <dd>{formatCurrency(total)}</dd>
          </div>
        </dl>
      </aside>
    </motion.div>
  )
}
