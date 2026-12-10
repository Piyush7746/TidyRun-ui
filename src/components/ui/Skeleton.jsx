import { cx } from '@/lib/format';

/** Striped placeholder block shown while server data streams in. */
export function Skeleton({ className }) {
    return <div className={cx('placeholder-stripes rounded-2xl', className)} aria-hidden="true" />;
}

/** `count` skeleton blocks laid out with the given grid classes. */
export function SkeletonGrid({ count = 3, gridClassName, itemClassName }) {
    return (
        <div className={gridClassName} aria-hidden="true">
            {Array.from({ length: count }, (_, i) => <Skeleton key={i} className={itemClassName} />)}
        </div>
    );
}
