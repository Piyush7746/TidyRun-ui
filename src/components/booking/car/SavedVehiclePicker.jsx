import { AddTile, OptionCard, OptionGrid } from '@/components/ui';
import { sizeMultiplierText } from '@/lib/format';

/** Signed-in: choose one of your saved vehicles, or add one. */
export function SavedVehiclePicker({ vehicles, selectedId, onSelect, onAdd }) {
    return (
        <OptionGrid label="Vehicle">
            {vehicles.map((v) => (
                <OptionCard key={v.id} selected={selectedId === v.id} onSelect={() => onSelect(v.id)} title={v.displayName} description={`${v.type} · ${sizeMultiplierText(v.sizeMultiplier)}`} />
            ))}
            <AddTile onClick={onAdd}>Add a vehicle</AddTile>
        </OptionGrid>
    );
}
