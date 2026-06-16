'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { api, getUser } from '../../../lib/api';
import Card from '../../../components/Card';
import Button from '../../../components/Button';

export default function Chat(){
 const { appointmentId } = useParams(); const [messages,setMessages]=useState([]); const [text,setText]=useState(''); const [user,setUser]=useState(null); const [error,setError]=useState('');
 async function load(){ try{ setUser(getUser()); setMessages(await api(`/messages/${appointmentId}`)); }catch(e){setError(e.message)} }
 useEffect(()=>{load()},[appointmentId]);
 async function send(e){ e.preventDefault(); if(!text.trim())return; try{ await api(`/messages/${appointmentId}`,{method:'POST',body:JSON.stringify({text})}); setText(''); load(); }catch(e){setError(e.message)} }
 return <div className="mx-auto max-w-3xl"><h1 className="text-4xl font-black">Therapy Chat</h1><p className="mt-2 text-calm-deep/70">Simple stored chat for MVP demo.</p>{error&&<p className="my-4 rounded-2xl bg-red-100 p-3 text-red-700">{error}</p>}
 <Card className="mt-6"><div className="mb-5 h-[430px] space-y-3 overflow-y-auto rounded-3xl bg-calm-cream/70 p-4">{messages.map(m=>{const mine=String(m.senderId?._id)===String(user?.id); return <div key={m._id} className={`flex ${mine?'justify-end':'justify-start'}`}><div className={`max-w-[80%] rounded-3xl p-3 ${mine?'bg-calm-teal text-white':'bg-white text-calm-deep'}`}><p className="text-xs font-bold opacity-80">{m.senderId?.name}</p><p>{m.text}</p></div></div>})}{messages.length===0&&<p className="text-center text-calm-deep/60">Start the conversation with a gentle message.</p>}</div>
 <form onSubmit={send} className="flex gap-3"><input className="flex-1 rounded-2xl border p-3" placeholder="Type your message..." value={text} onChange={e=>setText(e.target.value)}/><Button>Send</Button></form></Card></div>
}
