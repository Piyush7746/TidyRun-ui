import Link from 'next/link';
import { cx } from '@/lib/format';

/** Small inline accent-coloured action ("Edit", "+ Add", "Mark all read"). Link when `href` is set. */
export function TextButton({ href, tone = 'accent', className, children, ...props }) {
    const cls = cx('text-sm font-semibold', tone === 'danger' ? 'text-danger' : 'text-accent hover:text-accent-dark', className);
    if (href) return <Link href={href} className={cls} {...props}>{children}</Link>;
    return <button type="button" className={cls} {...props}>{children}</button>;
}
