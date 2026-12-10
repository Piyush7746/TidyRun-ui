'use client';

import { useBookingDraft } from '@/contexts/BookingDraftContext';
import { useAvailability } from '@/hooks/useCatalog';

/** The draft's chosen day + slot from live availability, and a "Mon, Nov 20 · 9:00 AM" label. */
export function useSelectedSlot() {
    const { draft } = useBookingDraft();
    const availability = useAvailability();
    const day = availability.data?.find((d) => d.date === draft.date);
    const slot = day?.slots.find((s) => s.time === draft.slot);
    const whenText = day && slot ? `${day.label} · ${slot.label}` : 'Time not selected';
    return { availability, day, slot, whenText };
}
