import React, { useEffect, useState } from 'react';
import api from '../lib/api.js';

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ title: '', price: '', category: 'Yoga Pants', description: '', stock: 10, images: [''] });
  const [suggestions, setSuggestions] = useState([]);

  const load = async () => {
    const list = await api.get('/products', { params: { limit: 100 } });
    setProducts(list.data.items);
    const us = await api.get('/admin/users');
    setUsers(us.data);
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    const payload = { ...form, price: Number(form.price), stock: Number(form.stock), images: form.images.filter(Boolean) };
    await api.post('/products', payload);
    setForm({ title: '', price: '', category: 'Yoga Pants', description: '', stock: 10, images: [''] });
    load();
  };

  const del = async (id) => { await api.delete(`/products/${id}`); load(); };

  const searchImages = async () => {
    try {
      const res = await api.get('/images/search', { params: { q: form.title || 'yoga apparel' } });
      setSuggestions(res.data.images);
    } catch (e) { setSuggestions([]); }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <section className="card p-4">
        <h2 className="font-semibold mb-3">Add product</h2>
        <div className="grid gap-2">
          <input className="bg-neutral-800 rounded px-3 py-2" placeholder="Title" value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))} />
          <div className="grid grid-cols-2 gap-2">
            <input className="bg-neutral-800 rounded px-3 py-2" placeholder="Price" value={form.price} onChange={e=>setForm(f=>({...f,price:e.target.value}))} />
            <input className="bg-neutral-800 rounded px-3 py-2" placeholder="Stock" value={form.stock} onChange={e=>setForm(f=>({...f,stock:e.target.value}))} />
          </div>
          <select className="bg-neutral-800 rounded px-3 py-2" value={form.category} onChange={e=>setForm(f=>({...f,category:e.target.value}))}>
            <option>Yoga Pants</option>
            <option>Sportswear</option>
          </select>
          <textarea className="bg-neutral-800 rounded px-3 py-2" placeholder="Description" value={form.description} onChange={e=>setForm(f=>({...f,description:e.target.value}))} />
          <div className="flex gap-2">
            <input className="flex-1 bg-neutral-800 rounded px-3 py-2" placeholder="Image URL" value={form.images[0]} onChange={e=>setForm(f=>({...f,images:[e.target.value]}))} />
            <button type="button" className="px-3 py-2 bg-neutral-800 rounded" onClick={searchImages}>Suggest</button>
          </div>
          {suggestions.length>0 && (
            <div className="grid grid-cols-3 gap-2">
              {suggestions.map((s, i) => (
                <button key={i} type="button" onClick={()=>setForm(f=>({...f,images:[s]}))}>
                  <img src={s} alt="" className="w-full h-24 object-cover rounded" />
                </button>
              ))}
            </div>
          )}
          <button className="px-4 py-2 bg-brand text-black rounded w-fit" onClick={save}>Save</button>
        </div>
      </section>
      <section>
        <h2 className="font-semibold mb-3">Products</h2>
        <div className="grid gap-3">
          {products.map(p => (
            <div key={p._id} className="card p-4 flex items-center gap-4">
              <img src={p.images?.[0]} alt={p.title} className="w-20 h-20 object-cover rounded" />
              <div className="flex-1">
                <div className="font-medium">{p.title}</div>
                <div className="text-sm text-neutral-400">${p.price} • {p.category}</div>
              </div>
              <button onClick={()=>del(p._id)} className="px-3 py-1 bg-neutral-800 rounded">Delete</button>
            </div>
          ))}
        </div>
        <h2 className="font-semibold mt-8 mb-3">Users</h2>
        <div className="card p-4">
          <ul className="text-sm text-neutral-300 space-y-1">
            {users.map(u => <li key={u._id}>{u.email} • {u.role}</li>)}
          </ul>
        </div>
      </section>
    </div>
  );
}
