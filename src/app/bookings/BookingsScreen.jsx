'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ErrorNote, PageHeader } from '@/components/ui';
import { BookingTabs } from '@/components/bookings/BookingTabs';
import { useMyBookings } from '@/hooks/useBookings';
import { UpcomingTab } from './UpcomingTab';
import { PastTab } from './PastTab';

// Parent for /bookings: owns the tab and both lists, renders one tab at a time.
export function BookingsScreen() {
    const [tab, setTab] = useState('upcoming');
    const upcoming = useMyBookings('CONFIRMED');
    const past = useMyBookings('COMPLETED');

    return (
        <div className="flex flex-col gap-5">
            <PageHeader title="My bookings" />
            <BookingTabs value={tab} onChange={setTab} upcomingCount={upcoming.data?.length} pastCount={past.data?.length} />
            <ErrorNote error={(tab === 'upcoming' ? upcoming : past).error} />
            {tab === 'upcoming' ? <UpcomingTab query={upcoming} onCompleted={() => setTab('past')} /> : <PastTab query={past} />}
            <p className="text-sm text-mute">
                Change how often we remind you in <Link href="/profile/reminders" className="font-semibold text-accent">rebook reminders</Link>.
            </p>
        </div>
    );
}
