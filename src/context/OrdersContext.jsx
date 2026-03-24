import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { v4 as uuidv4 } from 'uuid'

export const OrdersContext = createContext(null)

const ORDERS_STORAGE_KEY = 'shop-explorer-orders'

function loadOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function cloneItems(items) {
  try {
    return structuredClone(items)
  } catch {
    return JSON.parse(JSON.stringify(items))
  }
}

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState(() => loadOrders())

  useEffect(() => {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders))
  }, [orders])

  const placeOrder = useCallback((items, total, meta = {}) => {
    if (!Array.isArray(items) || items.length === 0) {
      console.warn('placeOrder: empty items')
      return null
    }
    const n = Number(total)
    if (!Number.isFinite(n) || n < 0) {
      console.warn('placeOrder: invalid total')
      return null
    }

    const id = uuidv4()
    const order = {
      id,
      items: cloneItems(items),
      total: n,
      date: new Date().toISOString(),
      status: 'Placed',
      ...(meta.customer?.name || meta.customer?.email
        ? { customer: { name: meta.customer.name, email: meta.customer.email } }
        : {}),
    }

    setOrders((prev) => [order, ...prev])
    return id
  }, [])

  const clearOrders = useCallback(() => {
    setOrders([])
  }, [])

  const getOrderById = useCallback(
    (id) => orders.find((o) => o.id === id) ?? null,
    [orders],
  )

  const value = useMemo(
    () => ({
      orders,
      placeOrder,
      clearOrders,
      getOrderById,
    }),
    [orders, placeOrder, clearOrders, getOrderById],
  )

  return (
    <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
  )
}
