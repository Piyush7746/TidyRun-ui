import { sizeMultiplierText } from '@/lib/format';
import { RecordListCard } from './RecordListCard';
import { RecordListItem } from './RecordListItem';

export function VehicleListCard({ vehicles, loading, onAdd, onEdit }) {
    return (
        <RecordListCard title="Vehicles" loading={loading} isEmpty={!vehicles?.length} onAdd={onAdd}>
            {vehicles?.map((v) => (
                <RecordListItem key={v.id} label={v.displayName} sub={`${v.type} · ${sizeMultiplierText(v.sizeMultiplier, 'detailing price')}`} onEdit={() => onEdit(v)} />
            ))}
        </RecordListCard>
    );
}
