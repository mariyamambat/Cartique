import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductCard from '../components/product/ProductCard'
import ProductGridSkeleton from '../components/skeletons/ProductGridSkeleton'
import { useProducts } from '../hooks/useProducts'

export default function HomePage() {
  const { products, loading, error, refetch } = useProducts()

  const featured = useMemo(() => {
    if (!products.length) return []
    return [...products]
      .sort((a, b) => b.rating.rate - a.rating.rate)
      .slice(0, 8)
  }, [products])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-12"
    >
      <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800 px-8 py-12 text-white shadow-sm sm:px-12">
        <p className="text-sm font-medium uppercase tracking-wide text-sky-300">
          Cartique
        </p>
        <h1 className="mt-2 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Discover products with search, filters, and a smooth cart flow
        </h1>
        <p className="mt-4 max-w-lg text-slate-300">
          Browse the catalog, save favorites, and checkout when you are ready.
        </p>
        <Link
          to="/products"
          className="mt-8 inline-flex rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100 active:scale-[0.98]"
        >
          Shop all products
        </Link>
      </section>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">
              Featured picks
            </h2>
            <p className="mt-1 text-slate-600">Top rated from the catalog</p>
          </div>
          <Link
            to="/products"
            className="text-sm font-medium text-sky-600 hover:underline"
          >
            View all
          </Link>
        </div>

        {error ? (
          <div
            className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            role="alert"
          >
            {error}
            <button
              type="button"
              onClick={() => refetch()}
              className="ml-2 font-medium underline"
            >
              Retry
            </button>
          </div>
        ) : null}

        <div className="mt-8">
          {loading ? (
            <ProductGridSkeleton />
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </motion.div>
  )
}
