'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { StepLayout } from '@/components/booking/frame/StepLayout';
import { AddressPicker } from '@/components/booking/steps/AddressPicker';
import { VehicleSummaryCard } from '@/components/booking/steps/VehicleSummaryCard';
import { PhonePicker } from '@/components/booking/steps/PhonePicker';
import { useService } from '@/components/booking/ServiceContext';
import { useBookingQuote } from '@/components/booking/useBookingQuote';
import { RecordFormModal } from '@/components/account/RecordFormModal';
import { useBookingDraft } from '@/contexts/BookingDraftContext';
import { useAddresses, usePhones, useVehicles } from '@/hooks/useAccount';

const pickDefault = (list, isPreferred) => (list.find(isPreferred) || list[0]).id;

// Step 2: where (sets the tax province) + contact number.
export default function LocationStep() {
    const service = useService();
    const router = useRouter();
    const { draft, update } = useBookingDraft();
    const quote = useBookingQuote();
    const addresses = useAddresses();
    const phones = usePhones();
    const vehicles = useVehicles({ enabled: service.key === 'car' });
    const [adding, setAdding] = useState(null); // 'address' | 'phone'

    // Default to the saved default address / primary phone
    useEffect(() => {
        const list = addresses.data;
        if (list?.length && !list.some((a) => a.id === draft.addressId)) update({ addressId: pickDefault(list, (a) => a.isDefault) });
    }, [addresses.data, draft.addressId, update]);
    useEffect(() => {
        const list = phones.data;
        if (list?.length && !list.some((p) => p.id === draft.phoneId)) update({ phoneId: pickDefault(list, (p) => p.type === 'Primary') });
    }, [phones.data, draft.phoneId, update]);

    const isCar = service.key === 'car';
    const vehicle = vehicles.data?.find((v) => v.id === draft.vehicleId);
    const hint = !draft.addressId ? 'Add an address to continue.' : isCar && !vehicle ? 'Pick a vehicle on the first step.' : null;

    return (
        <StepLayout quote={quote} cta={{ label: 'Continue to scheduling', disabled: !!hint, hint, onClick: () => router.push(`/book/${service.slug}/schedule`) }}>
            <AddressPicker addresses={addresses.data} loading={addresses.isPending} selectedId={draft.addressId} onSelect={(addressId) => update({ addressId })} onAdd={() => setAdding('address')} />
            {isCar && <VehicleSummaryCard vehicle={vehicle} changeHref={`/book/${service.slug}`} />}
            <PhonePicker phones={phones.data} selectedId={draft.phoneId} onSelect={(phoneId) => update({ phoneId })} onAdd={() => setAdding('phone')} />

            <RecordFormModal kind="address" open={adding === 'address'} record={null} onClose={() => setAdding(null)} onSaved={(a) => update({ addressId: a.id })} />
            <RecordFormModal kind="phone" open={adding === 'phone'} record={null} onClose={() => setAdding(null)} onSaved={(p) => update({ phoneId: p.id })} />
        </StepLayout>
    );
}
