import React, { useEffect, useState } from 'react';
import { api, authHeader } from '../../state/api.js';
import { useAuth } from '../../state/auth.jsx';

export default function Admin() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ title: '', price: 0, stock: 0, category: 'Yoga Pants', description: '', images: [''] });

  const load = () => {
    api.get('/admin/users', { headers: authHeader() }).then((r) => setUsers(r.data));
    api.get('/products').then((r) => setProducts(r.data.items));
  };
  useEffect(load, []);

  if (user?.role !== 'admin') return <div>Forbidden</div>;

  const save = async () => {
    if (form._id) await api.put(`/products/${form._id}`, form, { headers: authHeader() });
    else await api.post('/products', form, { headers: authHeader() });
    setForm({ title: '', price: 0, stock: 0, category: 'Yoga Pants', description: '', images: [''] });
    load();
  };
  const del = async (id) => { await api.delete(`/products/${id}`, { headers: authHeader() }); load(); };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <section className="space-y-3">
        <h2 className="text-xl font-bold">Users</h2>
        <div className="border border-neutral-800 rounded-xl p-3 max-h-80 overflow-auto">
          {users.map((u) => (
            <div key={u._id} className="flex items-center justify-between py-1 border-b border-neutral-800/60 last:border-0">
              <div>{u.email}</div>
              <div className="text-neutral-400 text-sm">{u.role}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-bold">Products</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          <input className="bg-neutral-900 rounded p-2" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input type="number" className="bg-neutral-900 rounded p-2" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
          <input type="number" className="bg-neutral-900 rounded p-2" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })} />
          <select className="bg-neutral-900 rounded p-2" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option>Yoga Pants</option>
            <option>Sportswear</option>
          </select>
          <input className="bg-neutral-900 rounded p-2 col-span-2" placeholder="Image URL" value={form.images[0]} onChange={(e) => setForm({ ...form, images: [e.target.value] })} />
          <textarea className="bg-neutral-900 rounded p-2 col-span-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <button onClick={save} className="inline-flex items-center justify-center rounded-md bg-brand px-4 py-2 font-semibold text-neutral-900 hover:bg-brand-dark transition col-span-2">{form._id ? 'Update' : 'Create'}</button>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {products.map((p) => (
            <div key={p._id} className="border border-neutral-800 rounded-xl p-3">
              <img src={p.images?.[0]} alt={p.title} className="h-40 w-full object-cover rounded" />
              <div className="mt-2 font-semibold">{p.title}</div>
              <div className="text-neutral-400 text-sm">${p.price} • {p.stock} in stock</div>
              <div className="mt-2 flex gap-2">
                <button className="inline-flex items-center justify-center rounded-md bg-brand px-3 py-1 font-semibold text-neutral-900 hover:bg-brand-dark transition" onClick={() => setForm(p)}>Edit</button>
                <button className="text-red-400 hover:text-red-300" onClick={() => del(p._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
