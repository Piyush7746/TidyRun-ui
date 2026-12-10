import { Card, SectionHeader } from '@/components/ui';
import { BookingRow } from '@/components/bookings/BookingRow';

export function UpcomingSection({ bookings, limit = 3 }) {
    return (
        <section className="flex flex-col gap-3">
            <SectionHeader title="Upcoming" linkHref="/bookings" linkLabel="All bookings" />
            {bookings.length === 0
                ? <Card padding="md" className="text-mute">No upcoming bookings yet.</Card>
                : bookings.slice(0, limit).map((b) => <BookingRow key={b.id} booking={b} />)}
        </section>
    );
}
