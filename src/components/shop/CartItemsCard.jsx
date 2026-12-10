import { Card } from '@/components/ui';
import { CartLineItem } from './CartLineItem';

export function CartItemsCard({ items, productsById, onQtyChange, onRemove }) {
    return (
        <Card className="flex flex-col divide-y divide-line px-5">
            {items.map((i) => (
                <CartLineItem key={i.key} item={i} product={productsById[i.productId]} onQtyChange={(q) => onQtyChange(i.key, q)} onRemove={() => onRemove(i.key)} />
            ))}
        </Card>
    );
}
