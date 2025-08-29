import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../state/api.js';
import { useCart } from '../state/cart.jsx';

export default function Product() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const { add } = useCart();
  useEffect(() => { api.get(`/products/${id}`).then((r) => setP(r.data)); }, [id]);
  if (!p) return <div>Loading...</div>;
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <img src={p.images?.[0]} alt={p.title} className="w-full rounded-xl border border-neutral-800" />
      <div>
        <h1 className="text-2xl font-bold">{p.title}</h1>
        <div className="text-neutral-400 mt-1">{p.category} • ⭐ {p.rating}</div>
        <div className="text-3xl text-brand mt-4">${p.price}</div>
        <p className="mt-4 text-neutral-300">{p.description}</p>
  <button onClick={() => add(p, 1)} className="inline-flex items-center justify-center rounded-md bg-brand px-4 py-2 font-semibold text-neutral-900 hover:bg-brand-dark transition mt-6">Add to cart</button>
      </div>
    </div>
  );
}
