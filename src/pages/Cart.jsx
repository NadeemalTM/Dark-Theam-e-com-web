import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../state/cart.jsx';

export default function Cart() {
  const { items, total, update, remove } = useCart();
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-8"
      >
        Shopping Cart
      </motion.h1>

      {items.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
          <p className="text-neutral-400 mb-8">Add some products to your cart and they will appear here</p>
          <Link 
            to="/shop" 
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-brand text-neutral-900 font-semibold hover:bg-brand-dark transition"
          >
            Continue Shopping
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8">
          {/* Cart Items */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex gap-6 p-4 rounded-xl border border-neutral-800 bg-neutral-900/50"
                >
                  {/* Product Image */}
                  <div className="w-24 h-24 rounded-lg overflow-hidden bg-neutral-900 flex-shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-contain p-2"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-grow">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="text-sm text-neutral-400">${item.price}</p>
                      </div>
                      <div className="text-brand font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => update(item.id, Math.max(1, item.quantity - 1))}
                          className="w-8 h-8 rounded-lg border border-neutral-800 flex items-center justify-center hover:bg-neutral-800"
                        >
                          -
                        </button>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => update(item.id, Math.max(1, Number(e.target.value)))}
                          className="w-16 text-center bg-neutral-900 border border-neutral-800 rounded-lg p-1"
                        />
                        <button
                          onClick={() => update(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg border border-neutral-800 flex items-center justify-center hover:bg-neutral-800"
                        >
                          +
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => remove(item.id)}
                        className="text-sm text-red-500 hover:text-red-400"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6"
            >
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between text-neutral-400">
                  <span>Subtotal ({items.length} items)</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                
                {/* Divider */}
                <div className="border-t border-neutral-800 my-4"></div>
                
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span className="text-brand">${total.toFixed(2)}</span>
                </div>

                {/* Checkout Button */}
                <Link
                  to="/checkout"
                  className="mt-6 w-full inline-flex items-center justify-center px-6 py-3 rounded-xl bg-brand text-neutral-900 font-semibold hover:bg-brand-dark transition"
                >
                  Proceed to Checkout
                </Link>

                {/* Continue Shopping */}
                <Link
                  to="/shop"
                  className="mt-4 w-full inline-flex items-center justify-center px-6 py-3 rounded-xl border border-neutral-800 hover:bg-neutral-800 transition"
                >
                  Continue Shopping
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
}
 
// Removed duplicate implementations from earlier edits.
