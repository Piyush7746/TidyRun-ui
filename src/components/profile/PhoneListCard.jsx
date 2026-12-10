import { RecordListCard } from './RecordListCard';
import { RecordListItem } from './RecordListItem';

export function PhoneListCard({ phones, loading, onAdd, onEdit }) {
    return (
        <RecordListCard title="Phone numbers" loading={loading} isEmpty={!phones?.length} onAdd={onAdd}>
            {phones?.map((p) => <RecordListItem key={p.id} label={p.number} tag={p.type} onEdit={() => onEdit(p)} />)}
        </RecordListCard>
    );
}
