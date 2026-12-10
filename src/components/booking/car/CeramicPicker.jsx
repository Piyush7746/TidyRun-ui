import { SectionCard, Segmented } from '@/components/ui';

export function CeramicPicker({ options, value, onChange }) {
    return (
        <SectionCard title="4. Ceramic coating (optional)">
            <Segmented ariaLabel="Ceramic coating" value={value} onChange={onChange} options={options.map((x) => ({ value: x.key, label: x.price ? `${x.label} $${x.price}` : x.label }))} />
        </SectionCard>
    );
}
