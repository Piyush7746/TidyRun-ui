'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useBookingDraft } from '@/contexts/BookingDraftContext';
import { useService } from './ServiceContext';

/** Sends the user back to an earlier step (`stepPath`, e.g. '/schedule') while `missing` is true. */
export function useStepGuard(missing, stepPath) {
    const router = useRouter();
    const { slug } = useService();
    const { hydrated } = useBookingDraft();
    useEffect(() => {
        if (hydrated && missing) router.replace(`/book/${slug}${stepPath}`);
    }, [hydrated, missing, router, slug, stepPath]);
}
