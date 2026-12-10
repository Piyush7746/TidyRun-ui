import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { getService } from '@/lib/catalog';
import { SERVICE_SLUGS } from '@/constants';
import { ServiceProvider } from '@/components/booking/ServiceContext';
import { BookingFrame } from '@/components/booking/frame/BookingFrame';
import { BookingDraftProvider } from '@/contexts/BookingDraftContext';
import { LoadingBlock } from '@/components/ui';

// Prerender the three service flows. The service + its configurator options are
// fetched on the server via the cached getService() and handed to every step.
export function generateStaticParams() {
    return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export const metadata = { title: 'Book a service' };

async function BookingShell({ params, children }) {
    const { slug } = await params;
    const service = await getService(slug);
    if (!service) notFound();
    return (
        <ServiceProvider service={service}>
            <BookingDraftProvider category={service.key}>
                <BookingFrame>{children}</BookingFrame>
            </BookingDraftProvider>
        </ServiceProvider>
    );
}

export default function BookLayout({ params, children }) {
    return (
        <Suspense fallback={<LoadingBlock label="Loading service…" />}>
            <BookingShell params={params}>{children}</BookingShell>
        </Suspense>
    );
}
