import { PillGroup, SectionCard } from '@/components/ui';

export function PickupLocationPicker({ locations, value, onChange }) {
    return (
        <SectionCard title="3. Where are the items?">
            <PillGroup options={locations.map((l) => ({ value: l.key, label: l.label, sub: l.price ? `+$${l.price}` : null }))} value={value} onChange={onChange} />
            <p className="text-sm text-mute">Have photos? Mention the items in the crew notes at review — the crew confirms the quote on arrival.</p>
        </SectionCard>
    );
}
