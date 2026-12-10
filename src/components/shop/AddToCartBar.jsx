import { Button, Stepper } from '@/components/ui';
import { money } from '@/lib/format';

export function AddToCartBar({ qty, onQtyChange, unitPrice, onAdd }) {
    return (
        <div className="flex items-center gap-3">
            <Stepper label="Quantity" value={qty} min={1} max={10} onChange={onQtyChange} />
            <Button size="lg" className="flex-1" onClick={onAdd}>Add to cart · {money(unitPrice * qty)}</Button>
        </div>
    );
}
