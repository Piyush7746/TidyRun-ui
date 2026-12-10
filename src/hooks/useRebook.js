'use client';

import { useRouter } from 'next/navigation';
import { writeDraft } from '@/contexts/BookingDraftContext';
import { useToast } from '@/contexts/ToastContext';
import { SLUG_BY_CATEGORY } from '@/constants';

// "Book again": copy a past booking's setup into the draft and jump to scheduling.
export function useRebook() {
    const router = useRouter();
    const toast = useToast();
    return (booking) => {
        writeDraft(booking.category, {
            config: booking.config,
            addressId: booking.addressId,
            vehicleId: booking.vehicleId,
            date: null,
            slot: null,
        });
        const slug = SLUG_BY_CATEGORY[booking.category];
        // Missing address/vehicle (deleted since) → start from the right step
        const step = booking.addressId ? '/schedule' : '/location';
        router.push(`/book/${slug}${step}`);
        toast('Copied your last setup — just pick a time');
    };
}
