import { Suspense } from 'react';
import { LoadingBlock } from '@/components/ui';
import { getProducts } from '@/lib/catalog';
import { CartScreen } from './CartScreen';

export const metadata = { title: 'Cart' };

// Product names/photos come from the cached catalog; cart contents live in the browser.
async function Cart() {
    const products = await getProducts();
    return <CartScreen products={products} />;
}

export default function CartPage() {
    return (
        <Suspense fallback={<LoadingBlock />}>
            <Cart />
        </Suspense>
    );
}
