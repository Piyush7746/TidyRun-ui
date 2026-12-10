import { SkeletonGrid } from '@/components/ui';
import { ServiceCard } from './ServiceCard';

const GRID = 'grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4';

export function ServiceGrid({ services, detailed }) {
    return <div className={GRID}>{services.map((s) => <ServiceCard key={s.key} service={s} detailed={detailed} />)}</div>;
}

export function ServiceGridSkeleton() {
    return <SkeletonGrid count={3} gridClassName={GRID} itemClassName="h-[300px]" />;
}
