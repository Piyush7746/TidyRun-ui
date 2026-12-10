import { Suspense } from 'react';
import { PageHeader } from '@/components/ui';
import { ProductGrid, ProductGridSkeleton } from '@/components/shop/ProductGrid';
import { getProducts } from '@/lib/catalog';

export const metadata = { title: 'Shop' };

async function Products() {
    const products = await getProducts();
    return <ProductGrid products={products} />;
}

export default function ShopPage() {
    return (
        <div className="flex flex-col gap-5">
            <PageHeader title="Shop" subtitle="TidyRun merch — free shipping over $75, or free local pickup in St. John's." />
            <Suspense fallback={<ProductGridSkeleton />}>
                <Products />
            </Suspense>
        </div>
    );
}
