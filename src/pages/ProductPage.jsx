import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import './ProductPage.css'

const API_URL = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_PRODUCTS_API) || 'https://fakestoreapi.com/products'

const ProductPage = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok')
        return res.json()
      })
      .then((data) => {
        if (!cancelled) {
          setProducts(data)
          setLoading(false)
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message)
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="product-page container">
      <h1 className="page-title">Products</h1>

      {loading && <p className="muted">Loading products...</p>}

      {error && <p className="error">Error fetching products: {error}</p>}

      {!loading && !error && (
        <div className="products-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductPage
