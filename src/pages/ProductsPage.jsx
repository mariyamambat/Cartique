import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import CategoryTabs from '../components/CategoryTabs'
import ErrorMessage from '../components/ErrorMessage'
import Filters from '../components/Filters'
import SearchBar from '../components/SearchBar'
import ProductGrid from '../components/product/ProductGrid'
import { useDebounce } from '../hooks/useDebounce'
import { useProducts } from '../hooks/useProducts'
import {
  applyProductFilters,
  sortProducts,
} from '../utils/product'

export default function ProductsPage() {
  const { products, categories, loading, error, refetch } = useProducts()
  const [search, setSearch] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [pricePresetId, setPricePresetId] = useState('all')
  const [sort, setSort] = useState('default')

  const debouncedSearch = useDebounce(search, 350)

  const visibleProducts = useMemo(() => {
    let list = applyProductFilters(products, {
      search: debouncedSearch,
      categoryId,
      pricePresetId,
    })
    list = sortProducts(list, sort)
    return list
  }, [products, debouncedSearch, categoryId, pricePresetId, sort])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Products
        </h1>
        <p className="mt-2 text-slate-600">
          Search, filter, and sort the catalog. Use tabs for categories; price and sort
          stay in the sidebar. Prices update as you type (debounced).
        </p>
        <div className="mt-6">
          <CategoryTabs
            categories={categories}
            categoryId={categoryId}
            onCategoryChange={setCategoryId}
          />
        </div>
      </div>

      <ErrorMessage message={error} onRetry={() => refetch()} />

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        <aside className="w-full shrink-0 lg:sticky lg:top-24 lg:w-72">
          <Filters
            pricePresetId={pricePresetId}
            onPricePresetChange={setPricePresetId}
            sort={sort}
            onSortChange={setSort}
          />
        </aside>

        <div className="min-w-0 flex-1 space-y-4">
          <SearchBar value={search} onChange={setSearch} />
          <p className="text-sm text-slate-500">
            {loading
              ? 'Loading…'
              : `${visibleProducts.length} product${visibleProducts.length === 1 ? '' : 's'} shown`}
          </p>
          <ProductGrid products={visibleProducts} loading={loading} />
        </div>
      </div>
    </motion.div>
  )
}
