'use client';
import { useEffect, useState } from 'react';
import { api, logout, getUser } from '../../lib/api';
import Card from '../../components/Card';
import Image from 'next/image';
import Button from '../../components/Button';

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await api('/profile');
        // API returns { profile } for both roles
        setProfile(data.profile || data);
      } catch (e) {
        setError(e.message);
        // token invalid – force logout
        logout();
      }
    };
    fetchProfile();
  }, []);

  if (error) return <p className="text-center mt-12 text-red-500">{error}</p>;
  if (!profile) return <p className="text-center mt-12">Loading…</p>;

  const isTherapist = profile.role === 'therapist';

  return (
    <div className="mx-auto max-w-4xl p-6">
      <h1 className="text-3xl font-black mb-6">My Profile</h1>
      <div className="flex items-center gap-6 mb-8">
        <div className="w-24 h-24 rounded-full bg-calm-mint flex items-center justify-center overflow-hidden">
          <Image src={profile.avatar || profile.profileImage || "/default-avatar.png"} alt="avatar" width={96} height={96} />
        </div>
        <div>
          <p className="text-xl font-semibold">{profile.name}</p>
          <p className="text-calm-deep/70">{profile.email}</p>
        </div>
      </div>

      {isTherapist && (
        <Card className="mb-6">
          <h2 className="text-xl font-bold mb-3">Therapist Details</h2>
          <ul className="space-y-2 text-calm-deep/80">
            <li><strong>Specialization:</strong> {profile.specialization}</li>
            <li><strong>Experience:</strong> {profile.experience}</li>
            <li><strong>Language:</strong> {profile.language}</li>
            <li><strong>Fees:</strong> {profile.fees}</li>
            <li><strong>Verified:</strong> {profile.verified ? 'Yes' : 'No'}</li>
            <li><strong>Bio:</strong> {profile.bio}</li>
          </ul>
        </Card>
      )}

      <Button onClick={logout} className="mt-4 rounded-full bg-calm-deep px-4 py-2 text-white">
        Logout
      </Button>
    </div>
  );
}
