import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../state/auth.jsx';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try { await login(email, password); nav('/'); } catch (e) { setError(e.response?.data?.message || 'Login failed'); } finally { setLoading(false); }
  };

  return (
    <form onSubmit={submit} className="max-w-sm mx-auto space-y-3">
      <h1 className="text-2xl font-bold">Login</h1>
      {error && <div className="text-red-400">{error}</div>}
      <input className="w-full bg-neutral-900 rounded p-2" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" className="w-full bg-neutral-900 rounded p-2" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
  <button disabled={loading} className="inline-flex items-center justify-center rounded-md bg-brand px-4 py-2 font-semibold text-neutral-900 hover:bg-brand-dark transition w-full">{loading ? '...' : 'Login'}</button>
      <div className="text-sm text-neutral-400">Admin: admin@gmail.com / 123456</div>
      <div className="text-sm text-neutral-400">User: user@gmail.com / 123456</div>
    </form>
  );
}
