import { Card, LoadingBlock, TextButton } from '@/components/ui';

/** Titled card with "+ Add" that lists saved records (children are RecordListItems). */
export function RecordListCard({ title, onAdd, loading, isEmpty, children }) {
    return (
        <Card padding="md" className="flex flex-col">
            <div className="flex items-center justify-between pb-2">
                <h3 className="font-bold">{title}</h3>
                <TextButton onClick={onAdd}>+ Add</TextButton>
            </div>
            {loading ? <LoadingBlock className="py-4" />
                : isEmpty ? <p className="py-2 text-sm text-mute">Nothing saved yet.</p>
                    : <ul className="flex flex-col divide-y divide-line">{children}</ul>}
        </Card>
    );
}
