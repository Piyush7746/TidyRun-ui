import { AddTile, LoadingBlock, OptionCard, OptionGrid, SectionCard } from '@/components/ui';
import { addressLine } from '@/lib/format';

export function AddressPicker({ addresses, loading, selectedId, onSelect, onAdd }) {
    return (
        <SectionCard title="Where should we come?" note="Tax is based on the service address">
            {loading ? <LoadingBlock /> : (
                <OptionGrid columns={1} label="Service address">
                    {addresses?.map((a) => (
                        <OptionCard key={a.id} selected={selectedId === a.id} onSelect={() => onSelect(a.id)} title={a.label} description={addressLine(a)} aside={a.taxLabel} />
                    ))}
                    <AddTile onClick={onAdd}>Add a new address</AddTile>
                </OptionGrid>
            )}
        </SectionCard>
    );
}
