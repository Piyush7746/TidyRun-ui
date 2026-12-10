'use client';

import { Greeting } from '@/components/dashboard/Greeting';
import { RebookReminderBanner } from '@/components/dashboard/RebookReminderBanner';
import { UpcomingSection } from '@/components/dashboard/UpcomingSection';
import { ServiceShortcuts } from '@/components/dashboard/ServiceShortcuts';
import { useAuth } from '@/contexts/AuthContext';
import { useMyProfile } from '@/hooks/useProfile';
import { useMyBookings, useRebookDue } from '@/hooks/useBookings';
import { useRebook } from '@/hooks/useRebook';
import { firstName } from '@/lib/format';

// Parent for /dashboard. Data was prefetched on the server (see page.js), so these hooks hit the cache.
export function DashboardScreen({ services }) {
    const { user } = useAuth();
    const { data: profile } = useMyProfile();
    const { data: due } = useRebookDue();
    const { data: upcoming = [] } = useMyBookings('CONFIRMED');
    const rebook = useRebook();

    return (
        <div className="flex flex-col gap-6">
            <Greeting name={firstName(profile?.myProfile?.fullName, profile?.me?.email || user?.email)} />
            {due && <RebookReminderBanner booking={due} onRebook={() => rebook(due)} />}
            <UpcomingSection bookings={upcoming} />
            <ServiceShortcuts services={services} />
        </div>
    );
}
