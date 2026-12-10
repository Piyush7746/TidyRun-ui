import Link from 'next/link';
import { Card, Thumbnail } from '@/components/ui';
import { StatusBadge } from './StatusBadge';

/** Compact clickable booking (dashboard "Upcoming"). */
export function BookingRow({ booking: b }) {
    return (
        <Card as={Link} href={`/bookings/${b.id}/confirmation`} padding="sm" hoverable className="flex items-center gap-4">
            <Thumbnail src={b.image} size="md" />
            <div className="flex min-w-0 flex-1 flex-col">
                <b>{b.serviceName}</b>
                <span className="truncate text-sm text-mute">{b.whenText} · {b.addressText}</span>
            </div>
            <StatusBadge status={b.status || 'CONFIRMED'} />
        </Card>
    );
}
