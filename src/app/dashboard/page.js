'use client';

import { useQuery } from '@apollo/client/react';
import { useAuth } from '@/contexts/AuthContext';
import { MY_PROFILE } from '@/graphql/profile';

export default function DashboardPage() {
    const { signOut } = useAuth();
    const { data, loading, error } = useQuery(MY_PROFILE);

    if (loading) return <main className="p-8">Loading…</main>;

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
