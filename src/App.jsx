import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedProducts from './components/FeaturedProducts'
import Categories from './components/Categories'
import Collections from './components/Collections'
import Sustainability from './components/Sustainability'
import About from './components/About'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import AuthModal from './components/AuthModal'
import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [authModal, setAuthModal] = useState({ isOpen: false, mode: 'login' })

  const openAuth = (mode) => setAuthModal({ isOpen: true, mode })
  const closeAuth = () => setAuthModal({ isOpen: false, mode: 'login' })

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-white text-neutral-900">
          <Navbar 
            onCartClick={() => setIsCartOpen(true)} 
            onAuthClick={openAuth}
          />
          <main>
            <Hero />
            <Categories id="new" />
            <FeaturedProducts onAddClick={openAuth} id="women" />
            <Collections id="men" />
            <Sustainability id="sustainability" />
            <About />
            <Newsletter />
          </main>
          <Footer />
          
          <AnimatePresence>
            {isCartOpen && (
              <CartDrawer onClose={() => setIsCartOpen(false)} />
            )}
        </AnimatePresence>

        <AnimatePresence>
          {authModal.isOpen && (
            <AuthModal 
              mode={authModal.mode} 
              onClose={closeAuth}
              onSwitchMode={(mode) => setAuthModal({ isOpen: true, mode })}
            />
          )}
        </AnimatePresence>
      </div>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
