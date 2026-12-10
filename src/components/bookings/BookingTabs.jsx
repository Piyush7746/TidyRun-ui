import { Segmented } from '@/components/ui';

const count = (n) => (n ?? '…');

export function BookingTabs({ value, onChange, upcomingCount, pastCount }) {
    return (
        <Segmented
            ariaLabel="Bookings"
            className="max-w-sm"
            value={value}
            onChange={onChange}
            options={[
                { value: 'upcoming', label: `Upcoming (${count(upcomingCount)})` },
                { value: 'past', label: `Past (${count(pastCount)})` },
            ]}
        />
    );
}
