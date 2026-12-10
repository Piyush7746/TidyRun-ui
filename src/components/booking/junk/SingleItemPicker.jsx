import { OptionCard, OptionGrid, SectionCard } from '@/components/ui';
import { QuantityRow } from './QuantityRow';

export function SingleItemPicker({ items, value, onChange, qty, maxQty, onQtyChange }) {
    return (
        <SectionCard title="2. What's the item?">
            <OptionGrid label="Item">
                {items.map((it) => <OptionCard key={it.key} selected={value === it.key} onSelect={() => onChange(it.key)} title={it.label} aside={`$${it.price}${it.note ? ` ${it.note}` : ''}`} />)}
            </OptionGrid>
            <QuantityRow label="How many?" note="More than 3 items? A quarter load is better value." stepperLabel="Item quantity" value={qty} min={1} max={maxQty} onChange={onQtyChange} />
        </SectionCard>
    );
}
