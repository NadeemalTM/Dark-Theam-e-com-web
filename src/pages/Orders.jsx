import React, { useEffect, useState } from 'react';
import { api, authHeader } from '../state/api.js';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  useEffect(() => { api.get('/orders/mine', { headers: authHeader() }).then((r) => setOrders(r.data)); }, []);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>
      <div className="space-y-4">
        {orders.map((o) => (
          <div key={o._id} className="border border-neutral-800 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="text-neutral-400 text-sm">{new Date(o.createdAt).toLocaleString()}</div>
              <div className={"text-sm " + (o.status === 'paid' ? 'text-green-400' : 'text-yellow-400')}>{o.status}</div>
            </div>
            <div className="mt-2 grid sm:grid-cols-2 gap-2">
              {o.items.map((it, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <img src={it.image} alt={it.title} className="w-16 h-16 object-cover rounded" />
                  <div className="flex-1">
                    <div className="font-medium">{it.title}</div>
                    <div className="text-neutral-400">{it.quantity} × ${it.price}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-2 text-right text-brand">Total: ${o.amount}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
