import axios from 'axios'
import { normalizeProduct } from '../utils/product'

export const API_BASE = 'https://fakestoreapi.com'

export const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
})

export async function fetchProducts() {
  const { data } = await apiClient.get('/products')
  if (!Array.isArray(data)) return []
  return data.map(normalizeProduct).filter(Boolean)
}

export async function fetchCategories() {
  const { data } = await apiClient.get('/products/categories')
  return Array.isArray(data) ? data : []
}

export async function fetchProductById(id) {
  const { data } = await apiClient.get(`/products/${id}`)
  return normalizeProduct(data)
}

/** PRD naming — same as fetch* helpers above. */
export {
  fetchProducts as getProducts,
  fetchCategories as getCategories,
  fetchProductById as getProductById,
}
