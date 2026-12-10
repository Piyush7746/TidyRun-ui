'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ErrorNote } from '@/components/ui';
import { StepLayout } from '@/components/booking/frame/StepLayout';
import { PaymentCard } from '@/components/booking/steps/PaymentCard';
import { RemindMeCard } from '@/components/booking/steps/RemindMeCard';
import { BookingSummaryCard } from '@/components/booking/steps/BookingSummaryCard';
import { useService } from '@/components/booking/ServiceContext';
import { useBookingQuote } from '@/components/booking/useBookingQuote';
import { useSelectedSlot } from '@/components/booking/useSelectedSlot';
import { useStepGuard } from '@/components/booking/useStepGuard';
import { useBookingDraft } from '@/contexts/BookingDraftContext';
import { useCreateBooking } from '@/hooks/useBookings';
import { useReminderSettings } from '@/hooks/useReminders';
import { useForm } from '@/hooks/useForm';
import { cardSchema } from '@/lib/validation';
import { money } from '@/lib/format';

// Demo payments: the Stripe test card is prefilled and only its last 4 digits go to the API.
const TEST_CARD = { name: '', number: '4242 4242 4242 4242', exp: '08 / 28', cvc: '123' };

// How many days until the rebook reminder for this service (null = off).
const cadenceFor = (settings, category) => {
    const svc = settings?.services.find((s) => s.category === category);
    return svc?.setting === 'never' ? settings?.defaultDays : svc?.effectiveDays ?? settings?.defaultDays;
};

// Step 5: pay and create the booking.
export default function PaymentStep() {
    const service = useService();
    const router = useRouter();
    const { draft, update, reset } = useBookingDraft();
    const quote = useBookingQuote({ withPromo: true });
    const { data: settings } = useReminderSettings();
    const { whenText } = useSelectedSlot();
    const create = useCreateBooking();
    const [method, setMethod] = useState('CARD');
    const cardForm = useForm({ schema: cardSchema, initialValues: TEST_CARD });
    useStepGuard(!draft.addressId || !draft.date || !draft.slot, '/review');

    const total = quote.data ? money(quote.data.total) : '';
    const submitBooking = (cardLast4) => create.mutate({
        category: service.key,
        config: draft.config,
        addressId: draft.addressId,
        phoneId: draft.phoneId || null,
        vehicleId: service.key === 'car' ? draft.vehicleId : null,
        date: draft.date,
        slot: draft.slot,
        notes: draft.notes || null,
        promoCode: draft.promoCode || null,
        paymentMethod: method,
        cardLast4,
        remind: draft.remind,
    }, {
        onSuccess: (booking) => { reset(); router.push(`/bookings/${booking.id}/confirmation`); },
    });

    // Card payments are validated first (field errors show under each input); PayPal goes straight through.
    const pay = method === 'CARD'
        ? cardForm.handleSubmit((card) => submitBooking(card.number.replace(/\D/g, '').slice(-4)))
        : () => submitBooking(null);

    const paypal = method === 'PAYPAL';
    const cardHint = !paypal && Object.values(cardForm.errors).some(Boolean) ? 'Check the card details above.' : null;
    const label = create.isPending ? (paypal ? 'Connecting to PayPal…' : 'Processing payment…') : paypal ? `Pay ${total} with PayPal` : `Pay ${total}`;

    return (
        <StepLayout quote={quote} cta={{ label, busy: create.isPending, disabled: !quote.data, hint: cardHint, onClick: pay }} asideExtra={<ErrorNote error={create.error} />}>
            <PaymentCard method={method} onMethodChange={setMethod} cardForm={cardForm} />
            <RemindMeCard checked={draft.remind} onChange={(remind) => update({ remind })} cadenceDays={cadenceFor(settings, service.key)} />
            <BookingSummaryCard summary={quote.data?.summary} whenText={whenText} />
        </StepLayout>
    );
}
