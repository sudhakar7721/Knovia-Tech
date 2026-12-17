import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import { products as fallback } from '../data/products'
import type { Product } from '../types'

// Products come from the MySQL database via the API. The bundled list in src/data/products.ts is shown
// immediately and used as a fallback if the API is unreachable, so the public site never looks broken.
let cache: Product[] | null = null

export function useProducts(): { products: Product[]; fromApi: boolean } {
  const [products, setProducts] = useState<Product[]>(cache ?? fallback)
  const [fromApi, setFromApi] = useState(cache !== null)
  useEffect(() => {
    let alive = true
    api<{ products: Product[] }>('/products')
      .then(r => { cache = r.products; if (alive) { setProducts(r.products); setFromApi(true) } })
      .catch(() => { /* keep the bundled fallback */ })
    return () => { alive = false }
  }, [])
  return { products, fromApi }
}
