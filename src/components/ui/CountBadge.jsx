import { cx } from '@/lib/format';

/** Tiny number bubble (cart count, unread count). Renders nothing for 0. */
export function CountBadge({ count, tone = 'dark' }) {
    if (!count) return null;
    return (
        <span className={cx('rounded-full px-[7px] py-px text-[11px] font-bold text-white', tone === 'dark' ? 'bg-ink' : 'bg-danger-strong')}>
            {count}
        </span>
    );
}
