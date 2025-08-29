import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../state/auth.jsx';
import { useCart } from '../state/cart.jsx';
import { AnimatePresence, motion } from 'framer-motion';

export default function RootLayout() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const loc = useLocation();
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="border-b border-neutral-800 sticky top-0 backdrop-blur bg-neutral-950/70 z-20">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-6">
          <Link to="/" className="text-xl font-bold">YPweb</Link>
          <nav className="flex gap-4 text-neutral-300">
            <Link to="/shop" className="hover:text-white">Shop</Link>
            {user && <Link to="/orders" className="hover:text-white">Orders</Link>}
            {user?.role === 'admin' && <Link to="/admin" className="hover:text-white">Admin</Link>}
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <Link to="/cart" className="relative hover:text-white">Cart
              <span className="ml-1 text-xs bg-brand text-neutral-900 rounded px-2 py-0.5">{items.length}</span>
            </Link>
            {user ? (
              <button className="text-neutral-300 hover:text-white" onClick={logout}>Logout</button>
            ) : (
              <>
                <Link to="/login" className="text-neutral-300 hover:text-white">Login</Link>
                <Link to="/signup" className="text-neutral-300 hover:text-white">Sign up</Link>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div key={loc.pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="border-t border-neutral-800 py-6 text-center text-neutral-400">© {new Date().getFullYear()} YPweb</footer>
    </div>
  );
}
