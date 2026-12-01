'use client';

import { useAuth } from '@/contexts/AuthContext';

export default function DashboardPage() {
    const { user, loading, signOut } = useAuth();

    if (loading) return <main className="p-8">Loading…</main>;

    return (
        <main className="flex flex-col gap-4 p-8">
            <h1 className="text-2xl font-semibold">Dashboard</h1>
            <p>Signed in as {user?.email}</p>
            <button className="w-fit rounded-md border px-4 py-2" onClick={() => signOut()}>
                Sign out
            </button>
        </main>
    );
}
