'use client';

import { Button, EmptyState, LoadingBlock, SuccessHeader } from '@/components/ui';
import { BookingReceiptCard } from '@/components/bookings/BookingReceiptCard';
import { RebookCadenceCard } from '@/components/bookings/RebookCadenceCard';
import { CADENCE_OPTIONS } from '@/components/reminders/cadences';
import { useToast } from '@/contexts/ToastContext';
import { useBooking } from '@/hooks/useBookings';
import { useMyProfile } from '@/hooks/useProfile';
import { useReminderSettings, useSetServiceReminder } from '@/hooks/useReminders';
import { downloadBookingIcs } from '@/lib/calendar';

const TITLES = { CONFIRMED: "You're booked!", CANCELLED: 'Booking cancelled', COMPLETED: 'Service completed' };

// The service's current reminder as one of CADENCE_OPTIONS ('default' resolves to the account default).
const currentCadence = (settings, category) => {
    const svc = settings?.services.find((s) => s.category === category);
    if (!svc) return null;
    return svc.setting === 'default' ? String(settings.defaultDays ?? 'never') : svc.setting;
};

export function ConfirmationScreen({ id }) {
    const { data: b, isPending } = useBooking(id);
    const { data: profile } = useMyProfile();
    const { data: settings } = useReminderSettings();
    const setReminder = useSetServiceReminder();
    const toast = useToast();

    if (isPending) return <LoadingBlock />;
    if (!b) return <EmptyState title="Booking not found" action={<Button href="/bookings">My bookings</Button>} />;

    const confirmed = b.status === 'CONFIRMED';
    const changeCadence = (value) => setReminder.mutate({ category: b.category, setting: value }, {
        onSuccess: () => toast(value === 'never'
            ? 'Reminders off for this service'
            : `We'll remind you ${CADENCE_OPTIONS.find((o) => o.value === value).label} after the service`),
    });

    return (
        <div className="mx-auto flex w-full max-w-[560px] flex-col items-center gap-5 text-center">
            <SuccessHeader title={TITLES[b.status]} subtitle={`Confirmation ${b.reference} sent to ${profile?.me?.email ?? 'your email'}`} />
            <BookingReceiptCard booking={b} />
            {confirmed && <RebookCadenceCard value={currentCadence(settings, b.category)} onChange={changeCadence} />}
            <div className="flex flex-wrap justify-center gap-2.5">
                <Button href="/bookings">View my bookings</Button>
                {confirmed && <Button variant="secondary" onClick={() => downloadBookingIcs(b)}>Add to calendar</Button>}
            </div>
        </div>
    );
}
