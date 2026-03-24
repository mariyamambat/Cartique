import { useCallback, useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { fetchCategories, fetchProductById, fetchProducts } from '../services/api'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [pList, cats] = await Promise.all([
        fetchProducts(),
        fetchCategories(),
      ])
      setProducts(pList)
      setCategories(cats)
    } catch (e) {
      const message =
        e?.response?.data?.message || e?.message || 'Failed to load products'
      setError(message)
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  return {
    products,
    categories,
    loading,
    error,
    refetch: load,
  }
}

export function useProduct(id) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(Boolean(id))
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    if (!id) return
    setLoading(true)
    setError(null)
    try {
      const data = await fetchProductById(id)
      setProduct(data)
    } catch (e) {
      const message =
        e?.response?.data?.message || e?.message || 'Failed to load product'
      setError(message)
      toast.error(message)
      setProduct(null)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    load()
  }, [load])

  return { product, loading, error, refetch: load }
}
