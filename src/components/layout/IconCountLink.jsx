import Link from 'next/link';
import { CountBadge } from '@/components/ui';
import { cx } from '@/lib/format';

/** "Cart 2" / "Inbox 3" header link. */
export function IconCountLink({ href, label, count, tone, compact }) {
    return (
        <Link href={href} className={cx('flex items-center gap-1.5', compact ? 'text-sm font-semibold' : 'text-[15px]')}>
            {label}<CountBadge count={count} tone={tone} />
        </Link>
    );
}
