// 'use client';

// import { useEffect, useState } from 'react';
// import { api } from '../../lib/api';
// import Card from '../../components/Card';
// import Button from '../../components/Button';
// import Sidebar from '../../components/Sidebar';

// export default function Admin() {
//     const [therapists, setTherapists] = useState([]);
//     const [msg, setMsg] = useState('');

//     async function load() {
//         try {
//             const data = await api('/admin/therapists');
//             setTherapists(data || []);
//         } catch (e) {
//             setMsg(e.message);
//         }
//     }

//     useEffect(() => {
//         load();
//     }, []);

//     async function verify(id) {
//         try {
//             await api(`/admin/therapists/${id}/verify`, {
//                 method: 'PATCH',
//             });

//             setMsg('Therapist verified successfully.');
//             load();
//         } catch (e) {
//             setMsg(e.message);
//         }
//     }

//     return (
//         <div className="flex min-h-screen bg-calm-soft">
//             <Sidebar />

//             <main className="flex-1 p-6">
//                 <div className="mx-auto max-w-6xl">
//                     <h1 className="text-4xl font-black text-calm-deep">
//                         Admin Verification
//                     </h1>

//                     <p className="mt-2 text-calm-deep/70">
//                         Approve therapists before patients can view and book them.
//                     </p>

//                     {msg && (
//                         <p className="my-4 rounded-2xl bg-calm-mint p-3 text-calm-deep">
//                             {msg}
//                         </p>
//                     )}

//                     <div className="mt-8 grid gap-5 md:grid-cols-2">
//                         {therapists.map((t) => (
//                             <Card key={t._id}>
//                                 <div className="flex justify-between gap-4">
//                                     <div>
//                                         <h2 className="text-xl font-bold text-calm-deep">
//                                             {t.userId?.name || t.name || 'Therapist'}
//                                         </h2>

//                                         <p className="text-calm-deep/70">
//                                             {t.userId?.email || t.email || 'No email found'}
//                                         </p>

//                                         <p className="mt-3 font-semibold text-calm-teal">
//                                             {t.specialization || 'No specialization'}
//                                         </p>

//                                         <p className="text-sm text-calm-deep/70">
//                                             {t.experience || '0 years'} • {t.language || 'N/A'}
//                                         </p>

//                                         <p className="mt-2 text-sm text-calm-deep">
//                                             ₹{t.fees || 0}/session
//                                         </p>
//                                     </div>

//                                     <div>
//                                         {t.verified ? (
//                                             <span className="rounded-full bg-calm-mint px-4 py-2 text-sm font-bold text-calm-deep">
//                                                 Verified
//                                             </span>
//                                         ) : (
//                                             <Button onClick={() => verify(t._id)}>
//                                                 Verify
//                                             </Button>
//                                         )}
//                                     </div>
//                                 </div>

//                                 <p className="mt-4 text-sm text-calm-deep/70">
//                                     {t.bio || 'No bio added yet.'}
//                                 </p>
//                             </Card>
//                         ))}
//                     </div>

//                     {therapists.length === 0 && (
//                         <Card className="mt-6">
//                             No therapists found for verification.
//                         </Card>
//                     )}
//                 </div>
//             </main>
//         </div>
//     );
// }