'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import Card from '@/components/Card';
import Button from '@/components/Button';
import Sidebar from '@/components/Sidebar';

export default function Dashboard() {
    const [appointments, setAppointments] = useState([]);
    const [user, setUser] = useState(null);
    const [msg, setMsg] = useState('');

    async function load() {
        try {
            const profile = await getProfile();
            setUser(profile);

            const data = await api('/appointments/my');
            setAppointments(Array.isArray(data) ? data : []);
        } catch (e) {
            setMsg(e.message);
        }
    }

    useEffect(() => {
        load();
    }, []);

    async function summary(id) {
        try {
            await api(`/appointments/${id}/summary`, { method: 'POST' });
            setMsg('AI summary generated.');
            load();
        } catch (e) {
            setMsg(e.message);
        }
    }

    return (
        <div className="flex min-h-screen bg-calm-soft">
            <Sidebar />

            <main className="flex-1 overflow-y-auto p-6">
                <div className="mx-auto max-w-6xl">
                    <h1 className="text-4xl font-black">Dashboard</h1>

                    <p className="mt-2 text-calm-deep/70">
                        Session history and follow-up summaries.
                    </p>

                    {msg && (
                        <p className="my-4 rounded-2xl bg-calm-mint p-3">
                            {msg}
                        </p>
                    )}

                    <div className="mt-8 grid gap-5">
                        {appointments.map((a) => (
                            <Card key={a._id}>
                                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                                    <div>
                                        <p className="text-sm font-semibold uppercase text-calm-teal">
                                            {a.status}
                                        </p>

                                        <h2 className="text-xl font-bold">
                                            {user?.role === 'patient'
                                                ? a.therapistId?.userId?.name || 'Therapist'
                                                : a.patientId?.name || 'Patient'}
                                        </h2>

                                        <p className="text-calm-deep/70">
                                            {a.date} at {a.time}
                                        </p>

                                        {a.therapistId?.specialization && (
                                            <p className="text-sm text-calm-deep/60">
                                                Specialization: {a.therapistId.specialization}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex gap-3">
                                        <Link
                                            href={`/chat/${a._id}`}
                                            className="rounded-2xl bg-calm-deep px-5 py-3 font-semibold text-white"
                                        >
                                            Open Chat
                                        </Link>

                                        <Button onClick={() => summary(a._id)}>
                                            AI Summary
                                        </Button>
                                    </div>
                                </div>

                                {a.summary && (
                                    <div className="mt-5 rounded-3xl bg-calm-lavender/70 p-4">
                                        <p className="font-bold">AI Session Summary</p>
                                        <p className="mt-2 text-sm leading-6 text-calm-deep/75">
                                            {a.summary}
                                        </p>
                                    </div>
                                )}
                            </Card>
                        ))}
                    </div>

                    {appointments.length === 0 && (
                        <Card className="mt-6">
                            No appointments yet. Book from therapist page.
                        </Card>
                    )}
                </div>
            </main>
        </div>
    );
}