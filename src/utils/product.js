/** Normalize Fake Store API product shape for the UI. */
export function normalizeProduct(raw) {
  if (!raw) return null
  return {
    id: raw.id,
    title: raw.title,
    price: Number(raw.price),
    description: raw.description,
    category: raw.category,
    image: raw.image,
    rating: {
      rate: raw.rating?.rate ?? 0,
      count: raw.rating?.count ?? 0,
    },
  }
}

/** Wishlist entries reuse the same shape (description optional for list display). */
export function normalizeWishlistItem(product) {
  const n = normalizeProduct(product)
  if (!n) return null
  return {
    id: n.id,
    title: n.title,
    price: n.price,
    image: n.image,
    category: n.category,
    description: n.description,
    rating: n.rating,
  }
}

export const PRICE_PRESETS = [
  { id: 'all', label: 'Any price', test: () => true },
  {
    id: '0-100',
    label: '$0 – $100',
    test: (p) => p.price >= 0 && p.price <= 100,
  },
  {
    id: '100-500',
    label: '$100 – $500',
    test: (p) => p.price > 100 && p.price <= 500,
  },
  {
    id: '500-1000',
    label: '$500 – $1,000',
    test: (p) => p.price > 500 && p.price <= 1000,
  },
  {
    id: '1000+',
    label: '$1,000+',
    test: (p) => p.price > 1000,
  },
]

export const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low to high' },
  { value: 'price-desc', label: 'Price: High to low' },
  { value: 'rating', label: 'Rating' },
  // Fake Store has no createdAt; id desc is a stand-in for "newest" listings.
  { value: 'newest', label: 'Newest (by id)' },
]

export function applyProductFilters(products, { search, categoryId, pricePresetId }) {
  let list = Array.isArray(products) ? [...products] : []
  const q = search.trim().toLowerCase()
  if (q) {
    list = list.filter((p) => p.title.toLowerCase().includes(q))
  }
  if (categoryId) {
    list = list.filter((p) => p.category === categoryId)
  }
  const preset =
    PRICE_PRESETS.find((r) => r.id === pricePresetId) ?? PRICE_PRESETS[0]
  if (preset?.test) {
    list = list.filter((p) => preset.test(p))
  }
  return list
}

export function sortProducts(list, sortKey) {
  const next = [...list]
  switch (sortKey) {
    case 'price-asc':
      return next.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return next.sort((a, b) => b.price - a.price)
    case 'rating':
      return next.sort((a, b) => b.rating.rate - a.rating.rate)
    case 'newest':
      return next.sort((a, b) => b.id - a.id)
    default:
      return next
  }
}
