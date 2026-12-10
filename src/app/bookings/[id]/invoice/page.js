import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { LoadingBlock } from '@/components/ui';
import { InvoiceDocument } from '@/components/invoice/InvoiceDocument';
import { serverGql } from '@/lib/graphql/server';
import { BOOKING } from '@/graphql/bookings';
import { MY_PROFILE } from '@/graphql/profile';
import { InvoiceActions } from './InvoiceActions';

export const metadata = { title: 'Invoice' };

// Server-rendered per request (dynamic): needs the user's session cookie, so the
// whole invoice streams in inside <Suspense>. Printable via the browser (Save as PDF).
async function Invoice({ params }) {
    const { id } = await params;
    const [{ booking: b }, { me, myProfile }] = await Promise.all([
        serverGql(BOOKING, { id }).catch(() => ({ booking: null })),
        serverGql(MY_PROFILE).catch(() => ({ me: null, myProfile: null })),
    ]);
    if (!b) notFound();

    return (
        <div className="mx-auto flex w-full max-w-[680px] flex-col gap-4">
            <InvoiceDocument booking={b} customerName={myProfile?.fullName} customerEmail={me?.email} />
            <InvoiceActions booking={b} />
        </div>
    );
}

export default function InvoicePage({ params }) {
    return (
        <Suspense fallback={<LoadingBlock label="Loading invoice…" />}>
            <Invoice params={params} />
        </Suspense>
    );
}
