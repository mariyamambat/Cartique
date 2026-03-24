import ProductCard from './ProductCard'
import ProductGridSkeleton from '../skeletons/ProductGridSkeleton'

export default function ProductGrid({ products, loading }) {
  if (loading) {
    return <ProductGridSkeleton />
  }

  if (!products.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center text-slate-600">
        No products match your filters. Try adjusting search or filters.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} index={i} />
      ))}
    </div>
  )
}
