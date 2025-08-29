import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import { api } from '../state/api.js';
import { useCart } from '../state/cart.jsx';
import { authHeader } from '../state/api.js';
import { useAuth } from '../state/auth.jsx';

const cardStyle = {
  style: {
    base: {
      color: '#fff',
      fontFamily: 'Arial, sans-serif',
      fontSmoothing: 'antialiased',
      fontSize: '16px',
      '::placeholder': {
        color: '#aab7c4',
      },
    },
    invalid: {
      color: '#fa755a',
      iconColor: '#fa755a',
    },
  },
};

export default function Checkout() {
  const stripe = useStripe();
  const elements = useElements();
  const nav = useNavigate();
  const { items, total, clear } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => { if (!user) nav('/login'); }, [user]);

  const handlePay = async () => {
    if (!stripe || !elements) return;
    setLoading(true); 
    setError('');
    
    try {
      const { data } = await api.post('/orders', { 
        items: items.map((it) => ({ productId: it.id, quantity: it.quantity })) 
      }, { headers: authHeader() });

      const result = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)
        }
      });

      if (result.error) throw new Error(result.error.message);
      
      await api.post('/orders/confirm', { orderId: data.orderId }, { headers: authHeader() })
        .catch(() => {});
      
      setSuccess(true);
      setTimeout(() => {
        clear();
        nav('/orders');
      }, 2000);
    } catch (e) {
      setError(e.message || 'Payment failed');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-bold">Your Cart is Empty</h2>
          <p className="text-neutral-400">Add some products to your cart before checking out</p>
          <Link 
            to="/shop" 
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-brand text-neutral-900 font-semibold hover:bg-brand-dark transition"
          >
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-8"
      >
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Checkout</h1>
          <Link to="/cart" className="text-neutral-400 hover:text-white transition">
            Back to Cart
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8">
          {/* Payment Form */}
          <div className="space-y-6">
            <div className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-6 space-y-4">
              <h2 className="text-xl font-semibold">Payment Details</h2>
              <div className="border border-neutral-800 rounded-xl p-4 bg-neutral-900">
                <CardElement options={cardStyle} />
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-red-500/20 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg"
                >
                  {error}
                </motion.div>
              )}

              {success && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-green-500/20 border border-green-500/50 text-green-400 px-4 py-3 rounded-lg"
                >
                  Payment successful! Redirecting to orders...
                </motion.div>
              )}
            </AnimatePresence>

            <button 
              onClick={handlePay} 
              disabled={loading || !stripe || success} 
              className="inline-flex items-center justify-center rounded-xl bg-brand px-6 py-3 font-semibold text-neutral-900 hover:bg-brand-dark transition w-full disabled:opacity-50"
            >
              {loading ? 'Processing...' : `Pay $${total.toFixed(2)}`}
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:order-last">
            <div className="sticky top-24 bg-neutral-900/50 border border-neutral-800 rounded-xl p-6 space-y-4">
              <h2 className="text-xl font-semibold">Order Summary</h2>
              
              <div className="space-y-3">
                {items.map((item) => (
                  <motion.div 
                    key={item.id}
                    layout
                    className="flex justify-between items-center text-sm"
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-6 h-6 bg-neutral-800 rounded-md flex items-center justify-center text-xs">
                        {item.quantity}
                      </span>
                      {item.title}
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </motion.div>
                ))}
              </div>

              <div className="border-t border-neutral-800 my-4"></div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-neutral-400">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
              </div>

              <div className="border-t border-neutral-800 pt-4">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total</span>
                  <span className="text-xl font-bold text-brand">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

