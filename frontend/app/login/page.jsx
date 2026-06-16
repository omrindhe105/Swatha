'use client';
import { useState } from 'react';
import { api } from '../../lib/api';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Link from 'next/link';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    setError('');
    try {
      const data = await api('/auth/login', { method: 'POST', body: JSON.stringify(form) });
      localStorage.setItem('swastha_token', data.token);
      localStorage.setItem('swastha_user', JSON.stringify(data.user));
      window.location.href = data.user.role === 'admin' ? '/admin' : '/dashboard';
    } catch (err) { setError(err.message); }
  }

  return <div className="mx-auto max-w-md"><Card>
    <h1 className="text-3xl font-black">Welcome back</h1>
    <p className="mb-6 mt-2 text-calm-deep/70">Login to continue your wellness journey.</p>
    {error && <p className="mb-3 rounded-xl bg-red-100 p-3 text-sm text-red-700">{error}</p>}
    <form onSubmit={submit} className="space-y-4">
      <input className="w-full rounded-2xl border p-3" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
      <input className="w-full rounded-2xl border p-3" type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
      <Button className="w-full">Login</Button>
    </form>
    <p className="mt-5 text-sm">New here? <Link className="font-bold text-calm-teal" href="/register">Create account</Link></p>
  </Card></div>;
}
