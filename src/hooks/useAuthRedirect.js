'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { safeNext } from '@/lib/routes';

/**
 * Shared by /login and /signup: reads ?next=, and sends already-signed-in users there.
 * `inBookingFlow` lets the pages tailor their copy.
 */
export function useAuthRedirect() {
    const params = useSearchParams();
    const router = useRouter();
    const { user, loading } = useAuth();
    const next = safeNext(params.get('next'));

    useEffect(() => {
        if (!loading && user) router.replace(next);
    }, [loading, user, next, router]);

    return { next, inBookingFlow: next.startsWith('/book/'), authError: params.get('error') };
}
