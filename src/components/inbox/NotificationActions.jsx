import { Button } from '@/components/ui';

/** Contextual button for a notification (rebook reminder → Book again, invoice → View). */
export function NotificationActions({ notification: n, onBookAgain }) {
    if (!n.bookingId) return null;
    if (n.kind === 'rebook') return <Button size="sm" onClick={() => onBookAgain(n)}>Book again</Button>;
    if (n.kind === 'invoice') return <Button size="sm" variant="secondary" href={`/bookings/${n.bookingId}/invoice`}>View invoice</Button>;
    return null;
}
