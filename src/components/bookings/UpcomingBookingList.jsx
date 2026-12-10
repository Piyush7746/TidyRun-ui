import { Button } from '@/components/ui';
import { BookingCard } from './BookingCard';
import { StatusBadge } from './StatusBadge';

export function UpcomingBookingList({ bookings, onCancel, onComplete, busy }) {
    return (
        <div className="flex flex-col gap-3">
            {bookings.map((b) => (
                <BookingCard
                    key={b.id}
                    booking={b}
                    badge={<StatusBadge status="CONFIRMED" />}
                    meta={`${b.whenText} · ${b.addressText}`}
                    actions={<>
                        <Button size="sm" variant="secondary" href={`/bookings/${b.id}/confirmation`}>Details</Button>
                        <Button size="sm" variant="danger" disabled={busy} onClick={() => onCancel(b)}>Cancel</Button>
                        <Button size="sm" variant="ghost" disabled={busy} onClick={() => onComplete(b)}>Mark completed (demo)</Button>
                    </>}
                />
            ))}
        </div>
    );
}
