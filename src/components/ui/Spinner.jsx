import { cx } from '@/lib/format';

export function Spinner({ className }) {
    return <span className={cx('inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent', className)} aria-hidden="true" />;
}
