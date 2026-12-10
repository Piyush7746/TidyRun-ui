'use client';

import { useRouter } from 'next/navigation';
import { ErrorNote, LoadingBlock, SectionCard } from '@/components/ui';
import { StepLayout } from '@/components/booking/frame/StepLayout';
import { DayPicker } from '@/components/booking/steps/DayPicker';
import { SlotPicker } from '@/components/booking/steps/SlotPicker';
import { useService } from '@/components/booking/ServiceContext';
import { useBookingQuote } from '@/components/booking/useBookingQuote';
import { useSelectedSlot } from '@/components/booking/useSelectedSlot';
import { useStepGuard } from '@/components/booking/useStepGuard';
import { useBookingDraft } from '@/contexts/BookingDraftContext';
import { useToast } from '@/contexts/ToastContext';

// Step 3: real availability (next 14 days, Sundays closed, full slots struck through).
export default function ScheduleStep() {
    const service = useService();
    const router = useRouter();
    const toast = useToast();
    const { draft, update } = useBookingDraft();
    const quote = useBookingQuote();
    const { availability, day, slot } = useSelectedSlot();
    useStepGuard(!draft.addressId, '/location');

    // A slot picked earlier may have been taken since
    const valid = !!slot?.available;
    const pickDay = (d) => (d.closed ? toast('Closed Sundays') : update({ date: d.date, slot: null }));
    const pickSlot = (s) => (s.available ? update({ slot: s.time }) : toast('That slot is booked'));

    return (
        <StepLayout quote={quote} cta={{ label: valid ? 'Continue to review' : 'Select a time', disabled: !valid, onClick: () => router.push(`/book/${service.slug}/review`) }}>
            <SectionCard title="Pick a date & time" note={quote.data?.duration}>
                {availability.isPending ? <LoadingBlock /> : (
                    <>
                        <ErrorNote error={availability.error} />
                        <DayPicker days={availability.data || []} selectedDate={draft.date} onSelect={pickDay} />
                        <SlotPicker day={day} selectedTime={draft.slot} onSelect={pickSlot} />
                    </>
                )}
            </SectionCard>
        </StepLayout>
    );
}
