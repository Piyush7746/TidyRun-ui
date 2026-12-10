'use client';

import { EmptyState, LoadingBlock, PageHeader, TextButton } from '@/components/ui';
import { NotificationList } from '@/components/inbox/NotificationList';
import { useToast } from '@/contexts/ToastContext';
import { useNotifications, useMarkRead } from '@/hooks/useReminders';
import { useRebook } from '@/hooks/useRebook';
import { gqlRequest } from '@/lib/graphql/client';
import { BOOKING } from '@/graphql/bookings';

export function InboxScreen() {
    const { data, isPending } = useNotifications();
    const { one, all } = useMarkRead();
    const rebook = useRebook();
    const toast = useToast();

    const bookAgain = async (n) => {
        one.mutate(n.id);
        try {
            const { booking } = await gqlRequest(BOOKING, { id: n.bookingId });
            if (booking) rebook(booking);
        } catch {
            toast("Couldn't load that booking");
        }
    };

    if (isPending) return <LoadingBlock />;
    const hasUnread = data?.some((n) => !n.read);

    return (
        <div className="flex flex-col gap-4">
            <PageHeader title="Inbox" action={hasUnread && <TextButton onClick={() => all.mutate()}>Mark all read</TextButton>} />
            {data?.length
                ? <NotificationList notifications={data} onOpen={(n) => one.mutate(n.id)} onBookAgain={bookAgain} />
                : <EmptyState title="You're all caught up" body="Booking confirmations, invoices and rebook reminders show up here." />}
        </div>
    );
}
