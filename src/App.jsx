import React, { useState } from 'react'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import { CartProvider } from './context/CartContext'
import Header from './components/Header'
import Footer from './components/Footer'
import './App.css'

const App = () => {
  const [view, setView] = useState('shop')

  return (
    <CartProvider>
      <div className="app-root">
        <Header view={view} setView={setView} />

        <main className="main-content">
          {view === 'shop' && <ProductPage />}
          {view === 'cart' && <CartPage />}
        </main>

        <Footer />
      </div>
    </CartProvider>
  )
}

export default App
