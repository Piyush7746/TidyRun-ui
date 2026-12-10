import { Pill, SectionCard } from '@/components/ui';
import { QuantityRow } from './QuantityRow';

/** Item categories; appliances add a count (refrigerant recovery fee each). */
export function ItemCategoryPicker({ categories, selected, onToggle, appliances, appliancePrice, maxAppliances, onAppliancesChange }) {
    return (
        <SectionCard title="2. What kind of items?">
            <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                    <Pill key={cat.key} selected={!!selected?.[cat.key]} sub={cat.price ? `+$${cat.price}` : null} onClick={() => onToggle(cat.key)}>{cat.label}</Pill>
                ))}
            </div>
            {selected?.appl && (
                <QuantityRow
                    label="Number of appliances"
                    note={`$${appliancePrice} each — refrigerant recovery & recycling fee`}
                    stepperLabel="Appliances"
                    value={appliances || 1}
                    min={1}
                    max={maxAppliances}
                    onChange={onAppliancesChange}
                />
            )}
        </SectionCard>
    );
}
