import { SectionCard, Stepper } from '@/components/ui';

export function BathroomsCard({ value, included, max, extraPrice, onChange }) {
    return (
        <SectionCard title="Bathrooms" note={`${included} included · +$${extraPrice} each additional`}>
            <Stepper label="Bathrooms" value={value} min={included} max={max} onChange={onChange} />
        </SectionCard>
    );
}
