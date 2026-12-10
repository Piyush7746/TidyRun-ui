import { SectionCard, Textarea } from '@/components/ui';

export function CrewNotesCard({ value, onChange }) {
    return (
        <SectionCard title="Notes for the crew">
            <Textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder="Gate code, parking, pets, items to watch out for…" maxLength={1000} />
        </SectionCard>
    );
}
