import Link from 'next/link';
import { cx } from '@/lib/format';

/** Desktop header links; `active` is the current section href. */
export function NavLinks({ links, active }) {
    return (
        <nav className="flex gap-[22px]" aria-label="Main">
            {links.map(([href, label]) => (
                <Link key={href} href={href} className={cx('text-[15px]', active === href ? 'font-bold text-accent' : 'font-medium text-ink hover:text-accent')}>
                    {label}
                </Link>
            ))}
        </nav>
    );
}
