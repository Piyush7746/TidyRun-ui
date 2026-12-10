import { Button } from '@/components/ui';
import { formatDate } from '@/lib/format';
import { BookingCard } from './BookingCard';
import { ReminderBadge } from './ReminderBadge';

export function PastBookingList({ bookings, onRebook }) {
    return (
        <div className="flex flex-col gap-3">
            {bookings.map((b) => (
                <BookingCard
                    key={b.id}
                    booking={b}
                    meta={`Completed ${formatDate(b.completedAt || b.scheduledDate)}`}
                    actions={<>
                        <ReminderBadge reminder={b.reminder} />
                        <span className="flex-1" />
                        <Button size="sm" variant="secondary" href={`/bookings/${b.id}/invoice`}>Invoice</Button>
                        <Button size="sm" onClick={() => onRebook(b)}>Book again</Button>
                    </>}
                />
            ))}
        </div>
    );
}
