import { SkeletonGrid } from '@/components/ui';
import { ProductCard } from './ProductCard';

const GRID = 'grid grid-cols-2 gap-4 md:grid-cols-4';

export function ProductGrid({ products }) {
    return <div className={GRID}>{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>;
}

export function ProductGridSkeleton() {
    return <SkeletonGrid count={4} gridClassName={GRID} itemClassName="aspect-[3/4]" />;
}
