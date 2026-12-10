import { Suspense } from 'react';
import { getServices } from '@/lib/catalog';
import { ServiceGrid, ServiceGridSkeleton } from './ServiceGrid';

// Server component: streams the cached service list into the grid.
async function Services({ detailed }) {
    const services = await getServices();
    return <ServiceGrid services={services} detailed={detailed} />;
}

export function ServiceGridSection({ detailed }) {
    return (
        <Suspense fallback={<ServiceGridSkeleton />}>
            <Services detailed={detailed} />
        </Suspense>
    );
}
