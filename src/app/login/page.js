'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function LoginPage() {
    const { signIn } = useAuth();
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        const { error } = await signIn(email, password);
        if (error) return setError(error.message);
        router.push('/dashboard');
    }

    return (
        <main className="flex flex-1 items-center justify-center p-8">
            <form onSubmit={handleSubmit} className="flex w-full max-w-sm flex-col gap-3">
                <h1 className="text-2xl font-semibold">Log in</h1>
                <input className="rounded-md border px-3 py-2" type="email" placeholder="Email"
                    value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input className="rounded-md border px-3 py-2" type="password" placeholder="Password"
                    value={password} onChange={(e) => setPassword(e.target.value)} required />
                {error && <p className="text-sm text-red-600">{error}</p>}
                <button className="rounded-md bg-foreground px-4 py-2 text-background" type="submit">
                    Log in
                </button>
            </form>
        </main>
    );
}
