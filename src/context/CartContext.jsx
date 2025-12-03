import React, { createContext, useState } from 'react'

export const CartContext = createContext(null)

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id)
      if (existing) {
        return prev.map((p) => (p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p))
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id))
  }

  const updateQuantity = (id, quantity) => {
    const q = Math.max(1, Math.floor(Number(quantity) || 0))
    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, quantity: q } : p)))
  }

  const clearCart = () => setCart([])

  const totalCount = cart.reduce((s, p) => s + p.quantity, 0)
  const totalPrice = cart.reduce((s, p) => s + p.quantity * p.price, 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, totalCount, totalPrice }}>
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider
