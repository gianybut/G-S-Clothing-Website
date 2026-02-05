import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])
  const [isLoadingCart, setIsLoadingCart] = useState(false)
  const { user, token } = useAuth()

  const API_URL = 'http://localhost:5000/api'

  // Load user's cart when they log in
  useEffect(() => {
    if (user && token) {
      loadUserCart()
    } else {
      // Clear cart when logged out
      setCartItems([])
    }
  }, [user, token])

  const loadUserCart = async () => {
    if (!token) return
    
    try {
      setIsLoadingCart(true)
      const response = await fetch(`${API_URL}/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setCartItems(data.cart || [])
      }
    } catch (error) {
      console.error('Failed to load cart:', error)
    } finally {
      setIsLoadingCart(false)
    }
  }

  const saveCartToBackend = async (items) => {
    if (!token) return

    try {
      await fetch(`${API_URL}/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ cartItems: items }),
      })
    } catch (error) {
      console.error('Failed to save cart:', error)
    }
  }

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === product.selectedSize)
      let updatedCart
      
      if (existing) {
        updatedCart = prev.map(item =>
          item.id === product.id && item.selectedSize === product.selectedSize
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      } else {
        updatedCart = [...prev, { ...product, quantity: 1 }]
      }

      // Save to backend if user is logged in
      if (token) {
        saveCartToBackend(updatedCart)
      }

      return updatedCart
    })
  }

  const removeFromCart = (productId, selectedSize) => {
    setCartItems(prev => {
      const updatedCart = prev.filter(item => 
        !(item.id === productId && item.selectedSize === selectedSize)
      )

      // Save to backend if user is logged in
      if (token) {
        saveCartToBackend(updatedCart)
      }

      return updatedCart
    })
  }

  const updateQuantity = (productId, selectedSize, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedSize)
      return
    }

    setCartItems(prev => {
      const updatedCart = prev.map(item =>
        item.id === productId && item.selectedSize === selectedSize
          ? { ...item, quantity }
          : item
      )

      // Save to backend if user is logged in
      if (token) {
        saveCartToBackend(updatedCart)
      }

      return updatedCart
    })
  }

  const clearCart = () => {
    setCartItems([])
    if (token) {
      saveCartToBackend([])
    }
  }

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const cartCount = cartItems.reduce(
    (count, item) => count + item.quantity,
    0
  )

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount,
      isLoadingCart
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
