import { addressLine } from '@/lib/format';
import { RecordListCard } from './RecordListCard';
import { RecordListItem } from './RecordListItem';

export function AddressListCard({ addresses, loading, onAdd, onEdit }) {
    return (
        <RecordListCard title="Service addresses" loading={loading} isEmpty={!addresses?.length} onAdd={onAdd}>
            {addresses?.map((a) => (
                <RecordListItem key={a.id} label={a.label} sub={addressLine(a)} tag={a.isDefault ? 'Default' : null} onEdit={() => onEdit(a)} />
            ))}
        </RecordListCard>
    );
}
