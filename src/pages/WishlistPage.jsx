import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import { useWishlist } from '../hooks/useWishlist'
import { formatCurrency } from '../utils/helpers'

export default function WishlistPage() {
  const {
    wishlist,
    removeFromWishlist,
    moveWishlistToCart,
  } = useWishlist()

  const handleMove = (p) => {
    moveWishlistToCart(p)
    toast.success('Moved to cart')
  }

  const handleRemove = (p) => {
    removeFromWishlist(p.id)
    toast.info('Removed from wishlist')
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Wishlist
        </h1>
        <p className="mt-2 text-slate-600">
          Saved items — move to cart or remove anytime.
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center text-slate-600">
          <p>Nothing saved yet.</p>
          <Link
            to="/products"
            className="mt-4 inline-block font-medium text-sky-600 hover:underline"
          >
            Explore products
          </Link>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {wishlist.map((p, index) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(index * 0.05, 0.3) }}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <Link
                to={`/products/${p.id}`}
                className="aspect-square bg-slate-100"
              >
                <img
                  src={p.image}
                  alt=""
                  className="h-full w-full object-contain p-4"
                  loading="lazy"
                />
              </Link>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs font-medium capitalize text-sky-600">
                  {p.category?.replace(/'/g, '’')}
                </p>
                <Link
                  to={`/products/${p.id}`}
                  className="mt-1 line-clamp-2 text-sm font-semibold text-slate-900 hover:text-sky-700"
                >
                  {p.title}
                </Link>
                <p className="mt-2 text-sm font-semibold text-slate-900">
                  {formatCurrency(p.price)}
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => handleMove(p)}
                    className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 active:scale-[0.98]"
                  >
                    Move to cart
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemove(p)}
                    className="rounded-lg border border-slate-200 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      )}
    </motion.div>
  )
}
