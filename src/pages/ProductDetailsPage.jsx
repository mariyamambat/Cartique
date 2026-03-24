import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import { HiOutlineHeart, HiHeart } from 'react-icons/hi2'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import ProductDetailSkeleton from '../components/skeletons/ProductDetailSkeleton'
import { useCart } from '../hooks/useCart'
import { useProduct } from '../hooks/useProducts'
import { formatCurrency } from '../utils/helpers'

export default function ProductDetailsPage() {
  const { id } = useParams()
  const { product, loading, error } = useProduct(id)
  const { addToCart, isInWishlist, toggleWishlist } = useCart()
  const [qty, setQty] = useState(1)

  if (loading) {
    return <ProductDetailSkeleton />
  }

  if (error || !product) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-slate-600">
          {error || 'Product not found.'}
        </p>
        <Link
          to="/products"
          className="mt-4 inline-block font-medium text-sky-600 hover:underline"
        >
          Back to products
        </Link>
      </div>
    )
  }

  const wishlisted = isInWishlist(product.id)

  const handleAddCart = () => {
    addToCart(product, qty)
    toast.success(`Added ${qty} item(s) to cart`)
  }

  const handleWishlist = () => {
    const was = wishlisted
    toggleWishlist(product)
    toast.info(was ? 'Removed from wishlist' : 'Saved to wishlist')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="grid gap-10 lg:grid-cols-2 lg:gap-14"
    >
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={16}
          className="product-detail-swiper pb-10"
        >
          {[product.image].map((src) => (
            <SwiperSlide key={src}>
              <div className="flex aspect-square items-center justify-center bg-slate-50">
                <img
                  src={src}
                  alt=""
                  className="max-h-full max-w-full object-contain p-6"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="flex flex-col">
        <p className="text-sm font-medium capitalize text-sky-600">
          {product.category.replace(/'/g, '’')}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
          {product.title}
        </h1>
        <p className="mt-4 text-2xl font-semibold text-slate-900">
          {formatCurrency(product.price)}
        </p>
        <p className="mt-2 text-sm text-slate-600">
          Rating {product.rating.rate.toFixed(1)} · {product.rating.count} reviews
        </p>
        <p className="mt-6 leading-relaxed text-slate-600">
          {product.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm text-slate-700">
            Qty
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) =>
                setQty(Math.max(1, Number(e.target.value) || 1))
              }
              className="w-20 rounded-lg border border-slate-200 px-3 py-2 text-center"
            />
          </label>
          <button
            type="button"
            onClick={handleAddCart}
            className="rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.98]"
          >
            Add to cart
          </button>
          <button
            type="button"
            onClick={handleWishlist}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50 active:scale-[0.98]"
          >
            {wishlisted ? (
              <HiHeart className="h-5 w-5 text-red-500" />
            ) : (
              <HiOutlineHeart className="h-5 w-5" />
            )}
            {wishlisted ? 'In wishlist' : 'Add to wishlist'}
          </button>
        </div>

        <Link
          to="/products"
          className="mt-8 text-sm font-medium text-sky-600 hover:underline"
        >
          ← All products
        </Link>
      </div>
    </motion.div>
  )
}
