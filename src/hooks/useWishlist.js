import { useCart } from './useCart'

export function useWishlist() {
  const {
    wishlist,
    isInWishlist,
    toggleWishlist,
    removeFromWishlist,
    addToWishlist,
    moveWishlistToCart,
  } = useCart()

  return {
    wishlist,
    isInWishlist,
    toggleWishlist,
    removeFromWishlist,
    addToWishlist,
    moveWishlistToCart,
  }
}
