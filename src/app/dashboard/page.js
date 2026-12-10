import { Suspense } from 'react';
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { LoadingBlock } from '@/components/ui';
import { serverGql } from '@/lib/graphql/server';
import { getServices } from '@/lib/catalog';
import { queryKeys } from '@/lib/react-query/queryKeys';
import { MY_PROFILE } from '@/graphql/profile';
import { MY_BOOKINGS, REBOOK_DUE } from '@/graphql/bookings';
import { DashboardScreen } from './DashboardScreen';

export const metadata = { title: 'Home' };

// Rendered per request on the server: reads the session cookie, prefetches the
// signed-in user's data with the same query keys the client hooks use, and hands it
// to TanStack Query via HydrationBoundary (no loading flash, no double fetch).
async function DashboardData() {
    const queryClient = new QueryClient();
    const [services] = await Promise.all([
        getServices(),
        queryClient.prefetchQuery({ queryKey: queryKeys.profile.me(), queryFn: () => serverGql(MY_PROFILE) }),
        queryClient.prefetchQuery({ queryKey: queryKeys.bookings.rebookDue(), queryFn: () => serverGql(REBOOK_DUE).then((d) => d.rebookDue) }),
        queryClient.prefetchQuery({ queryKey: queryKeys.bookings.list('CONFIRMED'), queryFn: () => serverGql(MY_BOOKINGS, { status: 'CONFIRMED' }).then((d) => d.myBookings) }),
    ]);
    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            <DashboardScreen services={services} />
        </HydrationBoundary>
    );
}

export default function DashboardPage() {
    return (
        <Suspense fallback={<LoadingBlock label="Loading your dashboard…" />}>
            <DashboardData />
        </Suspense>
    );
}
