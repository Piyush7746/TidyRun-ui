import { OptionCard, OptionGrid } from '@/components/ui';
import { sizeMultiplierText } from '@/lib/format';

/** Guest: pick a vehicle size. */
export function VehicleSizePicker({ sizes, value, onChange }) {
    return (
        <OptionGrid label="Vehicle size">
            {sizes.map((s) => <OptionCard key={s.type} selected={value === s.type} onSelect={() => onChange(s.type)} title={s.type} aside={sizeMultiplierText(s.multiplier)} />)}
        </OptionGrid>
    );
}
