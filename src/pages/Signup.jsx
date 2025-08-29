import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../state/auth.jsx';

export default function Signup() {
  const { signup } = useAuth();
  const nav = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try { await signup(name, email, password); nav('/'); } catch (e) { setError(e.response?.data?.message || 'Signup failed'); } finally { setLoading(false); }
  };

  return (
    <form onSubmit={submit} className="max-w-sm mx-auto space-y-3">
      <h1 className="text-2xl font-bold">Sign up</h1>
      {error && <div className="text-red-400">{error}</div>}
      <input className="w-full bg-neutral-900 rounded p-2" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input className="w-full bg-neutral-900 rounded p-2" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" className="w-full bg-neutral-900 rounded p-2" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button disabled={loading} className="inline-flex items-center justify-center rounded-md bg-brand px-4 py-2 font-semibold text-neutral-900 hover:bg-brand-dark transition w-full">{loading ? '...' : 'Create account'}</button>
    </form>
  );
}
