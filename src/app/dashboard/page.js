'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useMyProfile } from '@/hooks/useProfile';

export default function DashboardPage() {
    const { signOut } = useAuth();
    const { data, isPending, error } = useMyProfile();

    if (isPending) return <main className="p-8">Loading…</main>;

    return (
        <main className="flex flex-col gap-4 p-8">
            <h1 className="text-2xl font-semibold">Dashboard</h1>
            {error ? (
                <p className="text-red-600">Could not load profile: {error.message}</p>
            ) : (
                <p>
                    Signed in as {data?.me?.email}
                    {data?.myProfile?.fullName ? ` (${data.myProfile.fullName})` : ''}
                </p>
            )}
            <button className="w-fit rounded-md border px-4 py-2" onClick={() => signOut()}>
                Sign out
            </button>
        </main>
    );
}
