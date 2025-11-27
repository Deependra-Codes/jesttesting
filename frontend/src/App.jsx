import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import ProductList from './components/ProductList'
import ProductDetail from './components/ProductDetail'
import Cart from './components/Cart'

function App() {
  const [cartItems, setCartItems] = useState([])
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  // Load cart from localStorage on first render
  useEffect(() => {
    const stored = window.localStorage.getItem('cart')
    if (stored) {
      try {
        setCartItems(JSON.parse(stored))
      } catch {
        setCartItems([])
      }
    }
  }, [])

  // Persist cart to localStorage whenever it changes
  useEffect(() => {
    window.localStorage.setItem('cart', JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const updateQuantity = (id, quantity) => {
    setCartItems((prev) => {
      if (quantity <= 0) {
        return prev.filter((item) => item.id !== id)
      }
      return prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    })
  }

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="app-root">
      <Header cartCount={cartCount} />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<ProductList onAddToCart={addToCart} />} />
          <Route
            path="/products/:id"
            element={<ProductDetail onAddToCart={addToCart} />}
          />
          <Route
            path="/cart"
            element={
              <Cart
                items={cartItems}
                onUpdateQuantity={updateQuantity}
                onRemoveItem={removeFromCart}
                onCheckout={() => setIsCheckoutOpen(true)}
                isCheckoutOpen={isCheckoutOpen}
                onCloseCheckout={() => setIsCheckoutOpen(false)}
              />
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
