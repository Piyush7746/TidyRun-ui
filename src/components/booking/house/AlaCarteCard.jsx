import { SectionCard } from '@/components/ui';
import { AlaCarteRow } from './AlaCarteRow';

export function AlaCarteCard({ items, counts, minimum, onChange }) {
    return (
        <SectionCard title="2. Rooms & tasks" note={`Minimum visit $${minimum}`}>
            <div className="flex flex-col divide-y divide-line">
                {items.map((a) => <AlaCarteRow key={a.key} item={a} count={counts?.[a.key] || 0} onChange={(v) => onChange(a.key, v)} />)}
            </div>
        </SectionCard>
    );
}
