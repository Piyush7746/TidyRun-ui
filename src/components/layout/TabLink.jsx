import Link from 'next/link';
import { cx } from '@/lib/format';

/** One icon + label tab in the mobile bottom bar. */
export function TabLink({ href, label, icon: Icon, active }) {
    return (
        <Link href={href} aria-current={active ? 'page' : undefined} className={cx('flex flex-1 flex-col items-center gap-0.5 border-t-2 py-2 text-[11px]', active ? 'border-accent font-bold text-accent' : 'border-transparent font-medium text-mute')}>
            <Icon className="h-5 w-5" aria-hidden="true" />
            {label}
        </Link>
    );
}
