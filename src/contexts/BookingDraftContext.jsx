'use client';

import { createContext, useCallback, useContext, useMemo } from 'react';
import { useStoredValue, writeStored } from '@/lib/browserStore';

const BookingDraftContext = createContext(null);

const storageKey = (category) => `tidyrun:booking:${category}`;

// Starting configs match the demo's defaults.
export const DEFAULT_CONFIGS = {
    house: { property: 'two', scope: 'full', baths: 2, areas: { kitchen: true, baths: true }, extras: {}, rooms: { kitchen: 1, bath: 1 } },
    car: { season: 'year', package: 'standard', ceramic: 'none', addOns: {}, vehicleType: 'Sedan' },
    junk: { load: 'half', item: 'couch', itemQty: 1, categories: { household: true }, appliances: 1, location: 'curb' },
};

const emptyDraft = (category) => ({
    config: DEFAULT_CONFIGS[category],
    addressId: null,
    phoneId: null,
    vehicleId: null,
    date: null,
    slot: null,
    notes: '',
    promoCode: '',
    remind: true,
});

// Used by "Book again": copy a past booking's setup before navigating to the flow.
export const writeDraft = (category, draft) => writeStored('session', storageKey(category), { ...emptyDraft(category), ...draft });

/**
 * Holds one in-progress booking (per service) across the five step routes.
 * Lives in sessionStorage so a refresh or the sign-in detour keeps the setup.
 * `hydrated` is false during SSR / before the browser value has been read.
 */
export function BookingDraftProvider({ category, children }) {
    const fallback = useMemo(() => emptyDraft(category), [category]);
    const [stored, setDraft, hydrated] = useStoredValue('session', storageKey(category), fallback);
    const draft = useMemo(() => ({ ...fallback, ...stored }), [fallback, stored]);

    const update = useCallback((patch) => setDraft((d) => ({ ...d, ...(typeof patch === 'function' ? patch(d) : patch) })), [setDraft]);
    const updateConfig = useCallback((patch) => setDraft((d) => ({
        ...d,
        config: { ...d.config, ...(typeof patch === 'function' ? patch(d.config) : patch) },
    })), [setDraft]);
    const reset = useCallback(() => setDraft(emptyDraft(category)), [setDraft, category]);

    const value = useMemo(() => ({ category, draft, hydrated, update, updateConfig, reset }), [category, draft, hydrated, update, updateConfig, reset]);
    return <BookingDraftContext.Provider value={value}>{children}</BookingDraftContext.Provider>;
}

export function useBookingDraft() {
    const ctx = useContext(BookingDraftContext);
    if (!ctx) throw new Error('useBookingDraft must be used within a BookingDraftProvider');
    return ctx;
}
