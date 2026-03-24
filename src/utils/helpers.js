export const TAX_RATE = 0.08

export function formatCurrency(value) {
  const n = Number(value)
  if (Number.isNaN(n)) return '—'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(n)
}

export function cartSubtotal(cartItems) {
  if (!Array.isArray(cartItems)) return 0
  return cartItems.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0,
  )
}

export function taxAmount(subtotal, rate = TAX_RATE) {
  return subtotal * rate
}

export function formatOrderDate(isoString) {
  if (!isoString) return '—'
  const d = new Date(isoString)
  if (Number.isNaN(d.getTime())) return '—'
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(d)
}
