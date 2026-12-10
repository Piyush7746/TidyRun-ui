'use client';

import { useRouter } from 'next/navigation';
import { StepLayout } from '@/components/booking/frame/StepLayout';
import { ReviewSummaryCard } from '@/components/booking/steps/ReviewSummaryCard';
import { CrewNotesCard } from '@/components/booking/steps/CrewNotesCard';
import { PromoCodeCard } from '@/components/booking/steps/PromoCodeCard';
import { useService } from '@/components/booking/ServiceContext';
import { useBookingQuote } from '@/components/booking/useBookingQuote';
import { useSelectedSlot } from '@/components/booking/useSelectedSlot';
import { useStepGuard } from '@/components/booking/useStepGuard';
import { usePromoCode } from '@/components/booking/usePromoCode';
import { useBookingDraft } from '@/contexts/BookingDraftContext';
import { useAddresses, usePhones, useVehicles } from '@/hooks/useAccount';

// Step 4: everything in one place, crew notes and promo code.
export default function ReviewStep() {
    const service = useService();
    const router = useRouter();
    const { draft, update } = useBookingDraft();
    const quote = useBookingQuote({ withPromo: true });
    const { data: addresses } = useAddresses();
    const { data: phones } = usePhones();
    const { data: vehicles } = useVehicles({ enabled: service.key === 'car' });
    const { slot, whenText } = useSelectedSlot();
    const promo = usePromoCode();
    useStepGuard(!draft.date || !draft.slot, '/schedule');

    const base = `/book/${service.slug}`;
    const address = addresses?.find((a) => a.id === draft.addressId);
    const phone = phones?.find((p) => p.id === draft.phoneId);
    const vehicle = vehicles?.find((v) => v.id === draft.vehicleId);

    const rows = [
        { label: 'Service', value: quote.data?.summary || '…', editHref: base },
        ...(service.key === 'car' ? [{ label: 'Vehicle', value: vehicle ? `${vehicle.displayName} · ${vehicle.type}` : '—', editHref: base }] : []),
        { label: 'Address', value: address ? `${address.label} · ${address.line1}` : '—', editHref: `${base}/location` },
        { label: 'When', value: whenText, editHref: `${base}/schedule` },
        { label: 'Contact', value: phone?.number || 'No phone on file', editHref: `${base}/location` },
    ];

    return (
        <StepLayout quote={quote} cta={{ label: 'Continue to payment', disabled: !quote.data || !slot?.available, onClick: () => router.push(`${base}/payment`) }}>
            <ReviewSummaryCard rows={rows} />
            <CrewNotesCard value={draft.notes} onChange={(notes) => update({ notes })} />
            <PromoCodeCard {...promo} />
        </StepLayout>
    );
}
