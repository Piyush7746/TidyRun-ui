import Link from 'next/link';
import { cx } from '@/lib/format';
import { Spinner } from './Spinner';

const VARIANTS = {
    primary: 'bg-accent text-white hover:bg-accent-dark disabled:bg-[#aab2bc]',
    secondary: 'border border-line-strong bg-white text-ink hover:bg-[#f7f8f9] disabled:opacity-50',
    ghost: 'text-ink hover:bg-panel disabled:opacity-50',
    danger: 'border border-line-strong bg-white text-danger hover:bg-[#fdf4f2] disabled:opacity-50',
    dark: 'bg-ink text-white hover:bg-black disabled:opacity-50',
    success: 'border border-success-line bg-success-soft text-success disabled:opacity-100',
};
const SIZES = { sm: 'px-3 py-2 text-sm rounded-lg', md: 'px-4 py-2.5 rounded-[10px]', lg: 'px-[22px] py-3.5 text-base rounded-xl' };

/** Button, or a Link styled as one when `href` is set. `busy` shows a spinner and disables it. */
export function Button({ href, variant = 'primary', size = 'md', fullWidth, busy, className, children, prefetch, disabled, ...props }) {
    const cls = cx(
        'inline-flex items-center justify-center gap-2 font-semibold transition-colors disabled:cursor-not-allowed',
        VARIANTS[variant], SIZES[size], fullWidth && 'w-full', className,
    );
    if (href) return <Link href={href} prefetch={prefetch} className={cls} {...props}>{children}</Link>;
    return (
        <button type="button" className={cls} disabled={disabled || busy} {...props}>
            {busy && <Spinner />}
            {children}
        </button>
    );
}
