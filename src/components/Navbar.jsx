import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../state/AuthContext.jsx';
import { useCart } from '../state/CartContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const count = items.reduce((s, i) => s + i.quantity, 0);
  return (
    <nav className="border-b border-neutral-800 bg-neutral-950/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-6">
        <Link className="font-semibold text-brand" to="/">YPweb</Link>
        <div className="flex-1 flex gap-4">
          <NavLink to="/products" className={({isActive}) => `hover:text-brand ${isActive? 'text-brand':''}`}>Shop</NavLink>
          {user?.role === 'admin' && <NavLink to="/admin" className={({isActive}) => `hover:text-brand ${isActive? 'text-brand':''}`}>Admin</NavLink>}
        </div>
        <div className="ml-auto flex items-center gap-4">
          <NavLink to="/orders" className={({isActive}) => isActive? 'text-brand':''}>Orders</NavLink>
          <NavLink to="/cart" className={({isActive}) => `relative ${isActive? 'text-brand':''}`}>
            Cart
            {count>0 && (
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-2 -right-3 text-xs bg-brand text-black rounded-full px-2">
                {count}
              </motion.span>
            )}
          </NavLink>
          {user ? (
            <button onClick={logout} className="px-3 py-1 rounded bg-neutral-800 hover:bg-neutral-700">Logout</button>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/signup" className="px-3 py-1 rounded bg-brand text-black">Sign up</NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
