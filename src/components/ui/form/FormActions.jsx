import { cx } from '@/lib/format';

/** Right-aligned button row at the bottom of a form; `start` goes on the left (e.g. Remove). */
export function FormActions({ start, children, className }) {
    return (
        <div className={cx('flex flex-wrap items-center gap-2 pt-1', className)}>
            {start}
            <span className="flex-1" />
            {children}
        </div>
    );
}
