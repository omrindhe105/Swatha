'use client';
import { useState } from 'react';
import { api } from '../../lib/api';
import Card from '../../components/Card';
import Button from '../../components/Button';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'patient', age: '', specialization: 'Stress & Anxiety', experience: '1 year', language: 'English, Hindi', fees: 499, bio: '', profileImage: '' });
  const [error, setError] = useState('');
  async function submit(e) {
    e.preventDefault(); setError('');
    try {
      const data = await api('/auth/register', { method: 'POST', body: JSON.stringify(form) });

      const minimalUser = {
        id: data.user.id,
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,

      };



      localStorage.setItem('swastha_token', data.token); localStorage.setItem('swastha_user', JSON.stringify(minimalUser));
      window.location.href = '/dashboard';
    } catch (err) { setError(err.message) }
  }
  return <div className="mx-auto max-w-xl"><Card>
    <h1 className="text-3xl font-black">Create account</h1><p className="mb-6 mt-2 text-calm-deep/70">Register as patient or therapist.</p>
    {error && <p className="mb-3 rounded-xl bg-red-100 p-3 text-sm text-red-700">{error}</p>}
    <form onSubmit={submit} className="grid gap-4">
      <input className="rounded-2xl border p-3" placeholder="Full name" onChange={e => setForm({ ...form, name: e.target.value })} />
      <input className="rounded-2xl border p-3" placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
      <input className="rounded-2xl border p-3" type="password" placeholder="Password min 6 chars" onChange={e => setForm({ ...form, password: e.target.value })} />
      <input className="rounded-2xl border p-3" placeholder="Age" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} />
      <input type="file" accept="image/*" className="rounded-2xl border p-3" onChange={e => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onloadend = () => setForm({ ...form, profileImage: reader.result });
          reader.readAsDataURL(file);
        }
      }} />

      <select className="rounded-2xl border p-3" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}><option value="patient">Patient</option><option value="therapist">Therapist</option></select>
      {form.role === 'therapist' && <div className="grid gap-4 rounded-3xl bg-calm-mint/50 p-4">
        <input className="rounded-2xl border p-3" placeholder="Specialization" value={form.specialization} onChange={e => setForm({ ...form, specialization: e.target.value })} />
        <input className="rounded-2xl border p-3" placeholder="Experience" value={form.experience} onChange={e => setForm({ ...form, experience: e.target.value })} />
        <input className="rounded-2xl border p-3" placeholder="Languages" value={form.language} onChange={e => setForm({ ...form, language: e.target.value })} />
        <input className="rounded-2xl border p-3" type="number" placeholder="Fees" value={form.fees} onChange={e => setForm({ ...form, fees: Number(e.target.value) })} />
        <textarea className="rounded-2xl border p-3" placeholder="Short bio" value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} />

      </div>}
      <Button>Create account</Button>
    </form>
  </Card></div>
}
