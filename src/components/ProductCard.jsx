import React, { useContext, useState } from 'react'
import './ProductCard.css'
import { CartContext } from '../context/CartContext'

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext)
  const [adding, setAdding] = useState(false)

  const handleAdd = () => {
    setAdding(true)
    addToCart(product)
    setTimeout(() => setAdding(false), 600)
  }

  return (
    <div className="product-card">
      <div className="thumb">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="card-body">
        <h3 className="card-title">{product.title}</h3>
        <p className="card-price">${product.price}</p>
        <button className="btn-add" onClick={handleAdd} disabled={adding}>
          {adding ? 'Added' : 'Add to cart'}
        </button>
      </div>
    </div>
  )
}

export default ProductCard
