import { PageHeader } from '@/components/ui';
import { ServiceGridSection } from '@/components/catalog/ServiceGridSection';
import { PromoBanner } from '@/components/marketing/PromoBanner';

export const metadata = { title: 'Services' };

export default function ServicesPage() {
    return (
        <div className="flex flex-col gap-5">
            <PageHeader title="Services" subtitle="Transparent pricing. Tax is added at checkout based on your service address." />
            <ServiceGridSection detailed />
            <PromoBanner
                title="Care plans for your car"
                body="Monthly detailing memberships from $59 — priority scheduling and up to 25% off."
                href="/plans"
                cta="See care plans"
            />
        </div>
    );
}
