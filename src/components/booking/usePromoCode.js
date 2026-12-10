'use client';

import { useState } from 'react';
import { useBookingDraft } from '@/contexts/BookingDraftContext';
import { gqlRequest } from '@/lib/graphql/client';
import { CHECK_PROMO } from '@/graphql/catalog';
import { promoCodeSchema } from '@/lib/validation';

/** Promo input state + server check. A valid code is saved on the booking draft. */
export function usePromoCode() {
    const { draft, update } = useBookingDraft();
    const [code, setCode] = useState(draft.promoCode || '');
    const [message, setMessage] = useState(null); // { ok, text }
    const [checking, setChecking] = useState(false);

    const apply = async () => {
        const clean = code.trim();
        if (!clean) { update({ promoCode: '' }); setMessage(null); return; }
        const format = promoCodeSchema.safeParse(clean);
        if (!format.success) { setMessage({ ok: false, text: format.error.issues[0].message }); return; }
        setChecking(true);
        try {
            const { checkPromo } = await gqlRequest(CHECK_PROMO, { code: clean });
            update({ promoCode: checkPromo.valid ? checkPromo.code : '' });
            setMessage({ ok: checkPromo.valid, text: checkPromo.message });
        } catch {
            setMessage({ ok: false, text: "Couldn't check that code — try again." });
        } finally {
            setChecking(false);
        }
    };

    return { code, setCode, apply, checking, message };
}
