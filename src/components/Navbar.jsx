import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShoppingBag, Search, User, LogOut } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import SearchModal from './SearchModal'

export default function Navbar({ onCartClick, onAuthClick }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [isLogoHovered, setIsLogoHovered] = useState(false)
  const { cartCount } = useCart()
  const { user, logout } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'New Arrivals', href: '#new' },
    { name: 'Collections', href: '#men' },
    { name: 'Sustainability', href: '#sustainability' },
    { name: 'About', href: '#about' },
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white"
      >
        {/* Announcement Bar */}
        <div className="bg-neutral-900 text-white text-center py-2 text-xs tracking-wide">
          Free shipping on orders over $100 | Sustainable fashion for a better tomorrow
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-16 relative">
            {/* Mobile Menu Button - Left */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 -ml-2 hover:bg-neutral-100 rounded-full transition-colors absolute left-0"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Desktop Navigation - Left */}
            <div className="hidden md:flex items-center gap-8 absolute left-0">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors link-underline"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Logo - Center */}
            <motion.a 
              href="#" 
              className="cursor-pointer"
              onMouseEnter={() => setIsLogoHovered(true)}
              onMouseLeave={() => setIsLogoHovered(false)}
            >
              <motion.div
                className="relative h-8 flex items-center justify-center"
                animate={{ width: isLogoHovered ? 'auto' : 'auto' }}
              >
                {/* Main animated text - will split apart */}
                <div className="relative overflow-hidden">
                  <motion.div
                    className="text-2xl font-semibold tracking-tight"
                    animate={{
                      opacity: isLogoHovered ? 0 : 1,
                      scale: isLogoHovered ? 0.8 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    G&S
                  </motion.div>
                </div>

                {/* Expanded text - "Greatness & Sustainability" */}
                <div className="absolute left-1/2 -translate-x-1/2">
                  <motion.div
                    className="flex items-center gap-2 text-lg font-medium whitespace-nowrap"
                    animate={{
                      opacity: isLogoHovered ? 1 : 0,
                      scale: isLogoHovered ? 1 : 0.8,
                    }}
                    transition={{ duration: 0.3 }}
                    style={{ pointerEvents: isLogoHovered ? 'auto' : 'none' }}
                  >
                    <motion.span
                      animate={{
                        x: isLogoHovered ? 0 : 0,
                        opacity: isLogoHovered ? 1 : 0,
                      }}
                      transition={{ duration: 0.3, delay: 0.05 }}
                    >
                      Greatness
                    </motion.span>
                    <motion.span
                      animate={{
                        x: isLogoHovered ? 0 : 0,
                        opacity: isLogoHovered ? 1 : 0,
                      }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      &
                    </motion.span>
                    <motion.span
                      animate={{
                        x: isLogoHovered ? 0 : 0,
                        opacity: isLogoHovered ? 1 : 0,
                      }}
                      transition={{ duration: 0.3, delay: 0.15 }}
                    >
                      Sustainability
                    </motion.span>
                  </motion.div>
                </div>
              </motion.div>
            </motion.a>

            {/* Right Icons */}
            <div className="flex items-center gap-1 absolute right-0">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
                aria-label="Search"
              >
                <Search size={20} />
              </button>

              {/* User Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
                  aria-label="Account"
                >
                  {user ? (
                    <div className="w-6 h-6 rounded-full bg-neutral-900 text-white text-xs flex items-center justify-center font-medium">
                      {user.firstName[0]}
                    </div>
                  ) : (
                    <User size={20} />
                  )}
                </button>

                {/* User Dropdown */}
                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-48 bg-white border border-neutral-200 shadow-lg"
                    >
                      {user ? (
                        <>
                          <div className="px-4 py-3 border-b border-neutral-100">
                            <p className="text-sm font-medium">{user.firstName} {user.lastName}</p>
                            <p className="text-xs text-neutral-500">{user.email}</p>
                          </div>
                          <button
                            onClick={() => {
                              logout()
                              setShowUserMenu(false)
                            }}
                            className="w-full text-left px-4 py-3 text-sm hover:bg-neutral-50 flex items-center gap-2 text-red-600"
                          >
                            <LogOut size={16} />
                            Log Out
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => {
                              onAuthClick('login')
                              setShowUserMenu(false)
                            }}
                            className="w-full text-left px-4 py-3 text-sm hover:bg-neutral-50 border-b border-neutral-100"
                          >
                            Sign In
                          </button>
                          <button
                            onClick={() => {
                              onAuthClick('register')
                              setShowUserMenu(false)
                            }}
                            className="w-full text-left px-4 py-3 text-sm hover:bg-neutral-50"
                          >
                            Create Account
                          </button>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={onCartClick}
                className="p-2 hover:bg-neutral-100 rounded-full transition-colors relative"
                aria-label="Cart"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-neutral-900 text-white text-[10px] rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white z-40 pt-28"
          >
            <div className="px-6 py-8 space-y-6">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-2xl font-light text-neutral-900 hover:text-neutral-500 transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              <hr className="border-neutral-200" />
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  onAuthClick('login')
                }}
                className="block text-lg text-neutral-600"
              >
                Sign In / Register
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  )
}
