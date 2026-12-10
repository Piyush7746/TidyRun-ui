import { OptionCard, OptionGrid, SectionCard } from '@/components/ui';

export function DeliveryOptions({ value, onChange, freeShipping }) {
    return (
        <SectionCard title="Delivery">
            <OptionGrid label="Delivery">
                <OptionCard selected={value === 'SHIP'} onSelect={() => onChange('SHIP')} title="Ship to my address" description="Canada Post · 3–6 business days" aside={freeShipping ? 'Free' : '$9.99'} />
                <OptionCard selected={value === 'PICKUP'} onSelect={() => onChange('PICKUP')} title="Free local pickup" description="St. John's · ready next day" aside="Free" />
            </OptionGrid>
        </SectionCard>
    );
}
