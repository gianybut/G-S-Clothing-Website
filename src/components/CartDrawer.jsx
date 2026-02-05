import { motion } from 'framer-motion'
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function CartDrawer({ onClose }) {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart()

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/40 z-50"
      />

      {/* Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200">
          <h2 className="text-lg font-medium">Shopping Bag ({cartItems.length})</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-6">
              <ShoppingBag size={48} className="text-neutral-300 mb-4" />
              <h3 className="text-lg font-medium mb-2">Your bag is empty</h3>
              <p className="text-sm text-neutral-500 mb-6">
                Looks like you haven't added anything yet.
              </p>
              <button
                onClick={onClose}
                className="inline-flex items-center gap-2 bg-neutral-900 text-white px-6 py-3 text-sm hover:bg-neutral-800 transition-colors"
              >
                Continue Shopping
                <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <div className="divide-y divide-neutral-100">
              {cartItems.map((item) => (
                <motion.div
                  key={`${item.id}-${item.selectedSize}`}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex gap-4 p-6"
                >
                  {/* Product Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-32 object-cover flex-shrink-0"
                  />

                  {/* Product Info */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="text-sm font-medium">{item.name}</h3>
                        <p className="text-xs text-neutral-500 mt-1">
                          {item.color} / {item.selectedSize || 'M'}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id, item.selectedSize)}
                        className="p-1 text-neutral-400 hover:text-neutral-900 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-neutral-200">
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                          className="p-2 hover:bg-neutral-100 transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-10 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                          className="p-2 hover:bg-neutral-100 transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <p className="text-sm font-medium">${item.price * item.quantity}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-neutral-200 p-6 space-y-4">
            {/* Subtotal */}
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">Subtotal</span>
              <span className="font-medium">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">Shipping</span>
              <span className="text-neutral-500">Calculated at checkout</span>
            </div>

            {/* Checkout Button */}
            <button 
              onClick={() => {
                alert('Checkout functionality coming soon!')
                onClose()
              }}
              className="w-full bg-neutral-900 text-white py-4 text-sm font-medium hover:bg-neutral-800 transition-colors"
            >
              Proceed to Checkout
            </button>

            <p className="text-center text-xs text-neutral-500">
              Free shipping on orders over $100
            </p>
          </div>
        )}
      </motion.div>
    </>
  )
}
