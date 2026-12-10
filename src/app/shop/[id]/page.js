import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { LoadingBlock } from '@/components/ui';
import { getProduct } from '@/lib/catalog';
import { PRODUCT_IDS } from '@/constants';
import { ProductScreen } from './ProductScreen';

export const metadata = { title: 'Product' };

// Each product page is prerendered from the cached API data.
export function generateStaticParams() {
    return PRODUCT_IDS.map((id) => ({ id }));
}

async function Product({ params }) {
    const { id } = await params;
    const product = await getProduct(id);
    if (!product) notFound();
    return <ProductScreen product={product} />;
}

export default function ProductPage({ params }) {
    return (
        <Suspense fallback={<LoadingBlock />}>
            <Product params={params} />
        </Suspense>
    );
}
