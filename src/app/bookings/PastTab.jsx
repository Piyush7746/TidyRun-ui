'use client';

import { useState } from 'react';
import { EmptyState, LoadingBlock } from '@/components/ui';
import { CategoryFilter } from '@/components/bookings/CategoryFilter';
import { PastBookingList } from '@/components/bookings/PastBookingList';
import { useRebook } from '@/hooks/useRebook';

export function PastTab({ query }) {
    const [filter, setFilter] = useState('all');
    const rebook = useRebook();
    const list = (query.data || []).filter((b) => filter === 'all' || b.category === filter);

    return (
        <>
            <CategoryFilter value={filter} onChange={setFilter} />
            {query.isPending ? <LoadingBlock />
                : list.length === 0 ? <EmptyState title="No past bookings yet" body="Completed services show up here with invoices and rebook reminders." />
                    : <PastBookingList bookings={list} onRebook={rebook} />}
        </>
    );
}
