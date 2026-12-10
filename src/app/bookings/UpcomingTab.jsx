'use client';

import { Button, EmptyState, ErrorNote, LoadingBlock } from '@/components/ui';
import { UpcomingBookingList } from '@/components/bookings/UpcomingBookingList';
import { useCancelBooking, useCompleteBooking } from '@/hooks/useBookings';
import { useToast } from '@/contexts/ToastContext';

export function UpcomingTab({ query, onCompleted }) {
    const cancel = useCancelBooking();
    const complete = useCompleteBooking();
    const toast = useToast();

    if (query.isPending) return <LoadingBlock />;
    if (!query.data?.length) return <EmptyState title="No upcoming bookings" action={<Button href="/services">Book a service</Button>} />;

    return (
        <>
            <ErrorNote error={cancel.error || complete.error} />
            <UpcomingBookingList
                bookings={query.data}
                busy={cancel.isPending || complete.isPending}
                onCancel={(b) => cancel.mutate(b.id, { onSuccess: () => toast('Booking cancelled — refund issued') })}
                onComplete={(b) => complete.mutate(b.id, { onSuccess: () => { onCompleted(); toast('Marked completed — reminder scheduled'); } })}
            />
        </>
    );
}
