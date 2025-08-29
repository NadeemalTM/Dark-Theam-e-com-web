import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../lib/api.js';

export default function Products() {
  const [data, setData] = useState({ items: [], page: 1, pages: 1 });
  const [filters, setFilters] = useState({ q: '', category: '', minPrice: '', maxPrice: '', minRating: '' });
  const [loading, setLoading] = useState(false);

  const load = async (page = 1) => {
    setLoading(true);
    const params = { ...filters, page };
    const res = await api.get('/products', { params });
    setData(res.data);
    setLoading(false);
  };

  useEffect(() => { load(1); }, []);

  return (
    <div className="grid md:grid-cols-[240px_1fr] gap-6">
      <aside className="card p-4 h-fit sticky top-24">
        <div className="space-y-3">
          <input className="w-full bg-neutral-800 rounded px-3 py-2" placeholder="Search" value={filters.q} onChange={e=>setFilters(f=>({...f,q:e.target.value}))} />
          <select className="w-full bg-neutral-800 rounded px-3 py-2" value={filters.category} onChange={e=>setFilters(f=>({...f,category:e.target.value}))}>
            <option value="">All categories</option>
            <option>Yoga Pants</option>
            <option>Sportswear</option>
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input className="bg-neutral-800 rounded px-3 py-2" placeholder="Min $" value={filters.minPrice} onChange={e=>setFilters(f=>({...f,minPrice:e.target.value}))} />
            <input className="bg-neutral-800 rounded px-3 py-2" placeholder="Max $" value={filters.maxPrice} onChange={e=>setFilters(f=>({...f,maxPrice:e.target.value}))} />
          </div>
          <select className="w-full bg-neutral-800 rounded px-3 py-2" value={filters.minRating} onChange={e=>setFilters(f=>({...f,minRating:e.target.value}))}>
            <option value="">Any rating</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
            <option value="4.5">4.5+</option>
          </select>
          <div className="flex gap-2">
            <button className="px-3 py-2 bg-brand text-black rounded" onClick={()=>load(1)}>Apply</button>
            <button className="px-3 py-2 bg-neutral-800 rounded" onClick={()=>{setFilters({q:'',category:'',minPrice:'',maxPrice:'',minRating:''}); load(1);}}>Reset</button>
          </div>
        </div>
      </aside>
      <section>
        {loading && <div>Loading…</div>}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.items.map(p => (
            <div key={p._id} className="card p-4">
              <Link to={`/products/${p._id}`}>
                <img alt={p.title} src={p.images?.[0]} className="h-56 w-full object-cover rounded-lg" />
                <div className="mt-3">
                  <div className="font-semibold">{p.title}</div>
                  <div className="text-sm text-neutral-400">{p.category}</div>
                  <div className="mt-1 text-brand">${p.price.toFixed(2)}</div>
                </div>
              </Link>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 mt-6">
          <button disabled={data.page<=1} className="px-3 py-1 bg-neutral-800 rounded disabled:opacity-50" onClick={()=>load(data.page-1)}>Prev</button>
          <div className="text-sm text-neutral-400">Page {data.page} of {data.pages}</div>
          <button disabled={data.page>=data.pages} className="px-3 py-1 bg-neutral-800 rounded disabled:opacity-50" onClick={()=>load(data.page+1)}>Next</button>
        </div>
      </section>
    </div>
  );
}
