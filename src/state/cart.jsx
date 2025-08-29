import React, { createContext, useContext, useMemo, useState } from 'react';

const CartCtx = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // {id, title, price, image, quantity}

  const add = (p, qty = 1) => {
    setItems((prev) => {
      const i = prev.findIndex((x) => x.id === p._id || x.id === p.id);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], quantity: next[i].quantity + qty };
        return next;
      }
      return [...prev, { id: p._id || p.id, title: p.title, price: p.price, image: p.images?.[0], quantity: qty }];
    });
  };
  const remove = (id) => setItems((prev) => prev.filter((x) => x.id !== id));
  const update = (id, qty) => setItems((prev) => prev.map((x) => (x.id === id ? { ...x, quantity: qty } : x)));
  const clear = () => setItems([]);

  const total = useMemo(() => items.reduce((s, it) => s + it.price * it.quantity, 0), [items]);

  return <CartCtx.Provider value={{ items, add, remove, update, clear, total }}>{children}</CartCtx.Provider>;
}

export function useCart() {
  return useContext(CartCtx);
}
