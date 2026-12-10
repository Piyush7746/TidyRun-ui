'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';

/** Starts Google OAuth and exposes any error to show on the form. */
export function useGoogleSignIn(next) {
    const { signInWithGoogle } = useAuth();
    const [error, setError] = useState('');
    const start = async () => {
        setError('');
        const { error: err } = await signInWithGoogle(next);
        if (err) setError(err.message);
    };
    return { start, error };
}
