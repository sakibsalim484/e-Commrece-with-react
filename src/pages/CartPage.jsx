import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import './CartPage.css'

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, totalPrice, clearCart } = useContext(CartContext)

  if (!cart.length) {
    return (
      <div className="cart-page container">
        <h2>Your cart is empty</h2>
        <p>Add items from the Shop to see them here.</p>
      </div>
    )
  }

  return (
    <div className="cart-page container">
      <h2>Your Cart</h2>
      <div className="cart-list">
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.title} />
            <div className="item-info">
              <h3>{item.title}</h3>
              <p className="price">${item.price}</p>
              <div className="qty-controls">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                <input value={item.quantity} readOnly />
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>
            </div>
            <div className="item-actions">
              <p className="line-total">${(item.price * item.quantity).toFixed(2)}</p>
              <button className="btn-remove" onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Total: ${totalPrice.toFixed(2)}</h3>
        <div className="summary-actions">
          <button className="btn-clear" onClick={clearCart}>
            Clear Cart
          </button>
          <button className="btn-checkout">Checkout</button>
        </div>
      </div>
    </div>
  )
}

export default CartPage
