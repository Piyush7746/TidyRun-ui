'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, EmptyState, LoadingBlock, PageHeader, SectionCard } from '@/components/ui';
import { CartItemsCard } from '@/components/shop/CartItemsCard';
import { DeliveryOptions } from '@/components/shop/DeliveryOptions';
import { PaymentMethodPicker } from '@/components/checkout/PaymentMethodPicker';
import { SummaryPanel } from '@/components/checkout/SummaryPanel';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { useOrderQuote } from '@/hooks/useCatalog';
import { usePlaceOrder } from '@/hooks/useShop';
import { authHref } from '@/lib/routes';
import { money } from '@/lib/format';

const FREE_SHIPPING_FROM = 75;
const CART_PAYMENT_COPY = { CARD: 'Test card •••• 4242 (demo)', PAYPAL: "You'll confirm in PayPal (demo)" };

// Parent for /cart: cart items from the browser, prices from the API.
export function CartScreen({ products }) {
    const router = useRouter();
    const { user } = useAuth();
    const { items, ready, setQty, remove, clear } = useCart();
    const [fulfillment, setFulfillment] = useState('SHIP');
    const [method, setMethod] = useState('CARD');
    const productsById = Object.fromEntries(products.map((p) => [p.id, p]));
    const lineItems = items.filter((i) => productsById[i.productId]);
    const input = { items: lineItems.map(({ productId, color, size, qty }) => ({ productId, color, size, qty })), fulfillment };
    const quote = useOrderQuote(input);
    const place = usePlaceOrder();
    const itemsTotal = lineItems.reduce((n, i) => n + productsById[i.productId].price * i.qty, 0);

    if (!ready) return <LoadingBlock />;
    if (!lineItems.length) {
        return <EmptyState title="Your cart is empty" body="Caps, beanies and hoodies built for St. John's weather." action={<Button href="/shop">Shop merch</Button>} />;
    }

    const pay = () => {
        if (!user) return router.push(authHref('signin', '/cart'));
        place.mutate({ ...input, paymentMethod: method, cardLast4: method === 'CARD' ? '4242' : null }, {
            onSuccess: (order) => { clear(); router.push(`/shop/orders/${order.id}`); },
        });
    };
    const payLabel = place.isPending ? 'Processing…' : user ? `Pay ${quote.data ? money(quote.data.total) : ''}` : 'Sign in to check out';

    return (
        <div className="flex flex-col gap-5">
            <PageHeader title="Cart" />
            <div className="flex flex-wrap items-start gap-5">
                <div className="flex min-w-0 flex-[2_1_440px] flex-col gap-4">
                    <CartItemsCard items={lineItems} productsById={productsById} onQtyChange={setQty} onRemove={remove} />
                    <DeliveryOptions value={fulfillment} onChange={setFulfillment} freeShipping={itemsTotal >= FREE_SHIPPING_FROM} />
                    <SectionCard title="Payment">
                        <PaymentMethodPicker value={method} onChange={setMethod} descriptions={CART_PAYMENT_COPY} />
                    </SectionCard>
                </div>
                <SummaryPanel title="Order summary" className="sticky top-24 flex-[1_1_300px]" quote={quote.data && { ...quote.data, lines: [] }} loading={quote.isFetching} error={quote.error || place.error}>
                    <Button size="lg" onClick={pay} disabled={!quote.data} busy={place.isPending}>{payLabel}</Button>
                </SummaryPanel>
            </div>
        </div>
    );
}
