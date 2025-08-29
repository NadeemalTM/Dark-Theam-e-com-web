import React, { createContext, useContext, useMemo, useState } from 'react';

const CartCtx = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const add = (product, qty = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((p) => p._id === product._id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + qty };
        return copy;
      }
      return [...prev, { ...product, quantity: qty }];
    });
  };
  const remove = (id) => setItems((prev) => prev.filter((p) => p._id !== id));
  const clear = () => setItems([]);
  const total = useMemo(() => items.reduce((s, it) => s + it.price * it.quantity, 0), [items]);
  return <CartCtx.Provider value={{ items, add, remove, clear, total }}>{children}</CartCtx.Provider>;
}

export function useCart() { return useContext(CartCtx); }
