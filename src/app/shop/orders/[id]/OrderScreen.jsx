'use client';

import { Button, Card, EmptyState, LoadingBlock, PriceSummary, SuccessHeader } from '@/components/ui';
import { useOrder } from '@/hooks/useShop';

export function OrderScreen({ id }) {
    const { data: order, isPending } = useOrder(id);

    if (isPending) return <LoadingBlock />;
    if (!order) return <EmptyState title="Order not found" action={<Button href="/shop">Back to shop</Button>} />;

    return (
        <div className="mx-auto flex w-full max-w-[560px] flex-col items-center gap-5">
            <SuccessHeader title="Order placed" subtitle={`Order ${order.reference} · ${order.note}`} />
            <Card padding="md" className="w-full">
                <PriceSummary lines={order.lines} subtotal={order.subtotal} shipping={order.shipping} tax={order.tax} total={order.total} taxLabel={order.taxLabel} />
                <p className="pt-3 text-sm text-mute">Paid · {order.paymentMethod}</p>
            </Card>
            <Button href="/shop" variant="secondary">Keep shopping</Button>
        </div>
    );
}
