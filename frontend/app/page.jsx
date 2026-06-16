import Link from 'next/link';
import Card from '../components/Card';
import { ShieldCheck, Sparkles, CalendarHeart } from 'lucide-react';

export default function Home() {
  return (
    <section className="mx-auto max-w-6xl">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="mb-4 inline-flex rounded-full bg-calm-lavender px-4 py-2 text-sm font-semibold">Mental wellness made accessible</p>
          <h1 className="text-4xl font-black tracking-tight text-calm-deep sm:text-6xl">Find calm support with verified therapists.</h1>
          <p className="mt-5 text-lg leading-8 text-calm-deep/75">Swastha helps patients book therapy sessions, chat safely, and receive AI-powered session summaries for better follow-up care.</p>
          <div className="mt-8 flex gap-3">
            <Link href="/register" className="rounded-2xl bg-calm-teal px-6 py-3 font-bold text-white">Get Started</Link>
            <Link href="/therapists" className="rounded-2xl bg-white/80 px-6 py-3 font-bold text-calm-deep">Explore Therapists</Link>
          </div>
        </div>
        <Card className="bg-gradient-to-br from-calm-mint via-white to-calm-sky">
          <div className="rounded-3xl bg-white/70 p-6">
            <p className="text-sm font-semibold text-calm-teal">Today’s gentle reminder</p>
            <h2 className="mt-3 text-3xl font-bold">Breathe. Reflect. Heal.</h2>
            <p className="mt-4 text-calm-deep/70">A simple 5-minute check-in can help reduce stress and improve emotional awareness.</p>
          </div>
        </Card>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        <Card><ShieldCheck /><h3 className="mt-3 font-bold">Verified therapists</h3><p className="text-sm text-calm-deep/70">Admin-approved professionals only.</p></Card>
        <Card><CalendarHeart /><h3 className="mt-3 font-bold">Easy booking</h3><p className="text-sm text-calm-deep/70">Book sessions in a few clicks.</p></Card>
        <Card><Sparkles /><h3 className="mt-3 font-bold">AI summary</h3><p className="text-sm text-calm-deep/70">Get actionable post-session suggestions.</p></Card>
      </div>
    </section>
  );
}
