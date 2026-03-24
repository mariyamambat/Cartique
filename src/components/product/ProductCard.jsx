import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useCart } from '../../hooks/useCart'
import { formatCurrency } from '../../utils/helpers'

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart()

  const handleAdd = (e) => {
    e.preventDefault()
    addToCart(product, 1)
    toast.success('Added to cart')
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.04, 0.4) }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      <Link
        to={`/products/${product.id}`}
        className="block aspect-square overflow-hidden bg-slate-100"
      >
        <img
          src={product.image}
          alt=""
          className="h-full w-full object-contain p-4 transition duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium capitalize text-sky-600">
          {product.category?.replace(/'/g, '’') ?? '—'}
        </p>
        <Link to={`/products/${product.id}`}>
          <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-semibold text-slate-900 transition group-hover:text-sky-700">
            {product.title}
          </h3>
        </Link>
        <div className="mt-2 flex items-center gap-2 text-sm text-slate-600">
          <span className="font-semibold text-slate-900">
            {formatCurrency(product.price)}
          </span>
          <span className="text-slate-400">·</span>
          <span>
            {product.rating.rate.toFixed(1)} ({product.rating.count})
          </span>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="mt-4 w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.98]"
        >
          Add to cart
        </button>
      </div>
    </motion.article>
  )
}
