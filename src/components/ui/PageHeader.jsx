import { cx } from '@/lib/format';
import { H2, Muted } from './Typography';

/** Page title + optional subtitle on the left, optional action on the right. */
export function PageHeader({ title, subtitle, action, as = 'h1', className }) {
    return (
        <div className={cx('flex flex-wrap items-end justify-between gap-3', className)}>
            <div className="flex flex-col gap-1">
                <H2 as={as}>{title}</H2>
                {subtitle && <Muted>{subtitle}</Muted>}
            </div>
            {action}
        </div>
    );
}
