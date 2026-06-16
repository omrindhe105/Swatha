'use client';
import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { CalendarDays, Languages, IndianRupee } from 'lucide-react';

export default function Therapists(){
 const [therapists,setTherapists]=useState([]); const [msg,setMsg]=useState('');
 useEffect(()=>{api('/therapists').then(setTherapists).catch(e=>setMsg(e.message))},[]);
 async function book(id){
  const date = prompt('Enter date YYYY-MM-DD', new Date().toISOString().slice(0,10));
  const time = prompt('Enter time', '06:00 PM');
  if(!date || !time) return;
  try{ await api('/appointments',{method:'POST',body:JSON.stringify({therapistId:id,date,time})}); setMsg('Appointment booked successfully. Check dashboard.'); }
  catch(e){ setMsg(e.message); }
 }
 return <div className="mx-auto max-w-6xl"><h1 className="text-4xl font-black">Verified therapists</h1><p className="mt-2 text-calm-deep/70">Choose a supportive professional for your session.</p>{msg&&<p className="my-4 rounded-2xl bg-calm-mint p-3">{msg}</p>}
 <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{therapists.map(t=><Card key={t._id}>
  <div className="mb-4 h-20 rounded-3xl bg-gradient-to-r from-calm-mint via-calm-sky to-calm-lavender"></div>
  <h2 className="text-xl font-bold">{t.userId?.name}</h2><p className="font-semibold text-calm-teal">{t.specialization}</p><p className="mt-3 text-sm text-calm-deep/70">{t.bio}</p>
  <div className="mt-4 space-y-2 text-sm"><p className="flex gap-2"><CalendarDays size={18}/> {t.experience}</p><p className="flex gap-2"><Languages size={18}/> {t.language}</p><p className="flex gap-2"><IndianRupee size={18}/> ₹{t.fees}/session</p></div>
  <Button onClick={()=>book(t._id)} className="mt-5 w-full">Book Session</Button>
 </Card>)}</div>{therapists.length===0&&<Card className="mt-6">No verified therapists yet. Login as admin and verify therapist.</Card>}</div>
}
