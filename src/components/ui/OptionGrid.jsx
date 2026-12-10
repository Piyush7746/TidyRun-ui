import { cx } from '@/lib/format';

/** Two-column radiogroup layout for OptionCards. */
export function OptionGrid({ columns = 2, className, children, label }) {
    return (
        <div role="radiogroup" aria-label={label} className={cx('grid gap-2.5', columns === 2 && 'sm:grid-cols-2', className)}>
            {children}
        </div>
    );
}
