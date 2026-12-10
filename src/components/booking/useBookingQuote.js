'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useBookingDraft } from '@/contexts/BookingDraftContext';
import { useQuote } from '@/hooks/useCatalog';

// Server-priced quote for the current draft. Promo codes only count from the review step on.
export function useBookingQuote({ withPromo = false } = {}) {
    const { user } = useAuth();
    const { category, draft, hydrated } = useBookingDraft();
    const input = {
        category,
        config: draft.config,
        ...(user && draft.addressId ? { addressId: draft.addressId } : {}),
        ...(user && category === 'car' && draft.vehicleId ? { vehicleId: draft.vehicleId } : {}),
        ...(withPromo && draft.promoCode ? { promoCode: draft.promoCode } : {}),
    };
    return useQuote(input, { enabled: hydrated });
}
