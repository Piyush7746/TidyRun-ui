import { Pill, SectionCard } from '@/components/ui';

export function PhonePicker({ phones, selectedId, onSelect, onAdd }) {
    return (
        <SectionCard title="Contact number for the crew">
            <div className="flex flex-wrap gap-2">
                {phones?.map((p) => <Pill key={p.id} selected={selectedId === p.id} onClick={() => onSelect(p.id)} sub={p.type}>{p.number}</Pill>)}
                <Pill selected={false} onClick={onAdd}>Add</Pill>
            </div>
        </SectionCard>
    );
}
