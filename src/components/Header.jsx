import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import './Header.css'

const Header = ({ view, setView }) => {
  const { totalCount } = useContext(CartContext)

  return (
    <header className="site-header">
      <div className="header-inner container">
        <div className="brand" onClick={() => setView('shop')}>
          <h2>My Shop</h2>
        </div>
        <nav className="nav">
          <button className={`nav-btn ${view === 'shop' ? 'active' : ''}`} onClick={() => setView('shop')}>
            Shop
          </button>
          <button className={`nav-btn ${view === 'cart' ? 'active' : ''}`} onClick={() => setView('cart')}>
            Cart ({totalCount})
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header
