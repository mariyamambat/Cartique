import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { cartSubtotal } from '../utils/helpers'
import { normalizeWishlistItem } from '../utils/product'

export const CartContext = createContext(null)

const CART_STORAGE_KEY = 'shop-explorer-cart'
const WISHLIST_STORAGE_KEY = 'shop-explorer-wishlist'

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() =>
    loadJson(CART_STORAGE_KEY, []),
  )
  const [wishlist, setWishlist] = useState(() =>
    loadJson(WISHLIST_STORAGE_KEY, []),
  )

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
  }, [cartItems])

  useEffect(() => {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist))
  }, [wishlist])

  const subtotal = useMemo(() => cartSubtotal(cartItems), [cartItems])

  const addToCart = useCallback((product, quantity = 1) => {
    if (!product?.id) return
    const qty = Math.max(1, Number(quantity) || 1)
    setCartItems((prev) => {
      const existing = prev.find((i) => i.productId === product.id)
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id
            ? { ...i, quantity: i.quantity + qty }
            : i,
        )
      }
      return [
        ...prev,
        {
          productId: product.id,
          quantity: qty,
          price: Number(product.price),
          title: product.title,
          image: product.image,
          category: product.category,
        },
      ]
    })
  }, [])

  const removeFromCart = useCallback((productId) => {
    setCartItems((prev) => prev.filter((i) => i.productId !== productId))
  }, [])

  const updateQuantity = useCallback((productId, quantity) => {
    const q = Number(quantity)
    if (!Number.isFinite(q) || q < 1) {
      setCartItems((prev) => prev.filter((i) => i.productId !== productId))
      return
    }
    setCartItems((prev) =>
      prev.map((i) =>
        i.productId === productId ? { ...i, quantity: q } : i,
      ),
    )
  }, [])

  const clearCart = useCallback(() => {
    setCartItems([])
  }, [])

  const isInWishlist = useCallback(
    (productId) => wishlist.some((p) => p.id === productId),
    [wishlist],
  )

  const addToWishlist = useCallback((product) => {
    const entry = normalizeWishlistItem(product)
    if (!entry) return
    setWishlist((prev) => {
      if (prev.some((p) => p.id === entry.id)) return prev
      return [...prev, entry]
    })
  }, [])

  const removeFromWishlist = useCallback((productId) => {
    setWishlist((prev) => prev.filter((p) => p.id !== productId))
  }, [])

  const toggleWishlist = useCallback((product) => {
    if (!product?.id) return
    setWishlist((prev) => {
      if (prev.some((p) => p.id === product.id)) {
        return prev.filter((p) => p.id !== product.id)
      }
      const entry = normalizeWishlistItem(product)
      return entry ? [...prev, entry] : prev
    })
  }, [])

  const moveWishlistToCart = useCallback(
    (product) => {
      if (!product?.id) return
      addToCart(product, 1)
      removeFromWishlist(product.id)
    },
    [addToCart, removeFromWishlist],
  )

  const cartItemCount = useMemo(
    () => cartItems.reduce((n, i) => n + i.quantity, 0),
    [cartItems],
  )

  const value = useMemo(
    () => ({
      cartItems,
      wishlist,
      subtotal,
      cartItemCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      isInWishlist,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      moveWishlistToCart,
    }),
    [
      cartItems,
      wishlist,
      subtotal,
      cartItemCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      isInWishlist,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      moveWishlistToCart,
    ],
  )

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  )
}
