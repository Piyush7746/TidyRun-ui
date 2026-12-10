import { Suspense } from 'react';
import { PageHeader, Skeleton } from '@/components/ui';
import { getCarePlans } from '@/lib/catalog';
import { PlansScreen } from './PlansScreen';

export const metadata = { title: 'Care plans' };

async function Plans() {
    const plans = await getCarePlans();
    return <PlansScreen plans={plans} />;
}

export default function PlansPage() {
    return (
        <div className="flex flex-col gap-5">
            <PageHeader title="Care plans" subtitle="Monthly detailing memberships. Your plan discount is applied automatically to every car detail you book." />
            <Suspense fallback={<Skeleton className="h-[360px]" />}>
                <Plans />
            </Suspense>
        </div>
    );
}
