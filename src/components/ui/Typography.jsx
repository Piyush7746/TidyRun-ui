import { cx } from '@/lib/format';

export function H1({ className, children }) {
    return <h1 className={cx('font-display text-[38px] font-bold leading-[1.02] tracking-[-0.03em] text-balance md:text-[56px]', className)}>{children}</h1>;
}

export function H2({ as: Tag = 'h2', className, children }) {
    return <Tag className={cx('font-display text-[26px] font-bold tracking-[-0.02em] md:text-[32px]', className)}>{children}</Tag>;
}

export function H3({ className, children }) {
    return <h3 className={cx('font-display text-xl font-bold tracking-[-0.01em]', className)}>{children}</h3>;
}

export function Muted({ as: Tag = 'p', className, children }) {
    return <Tag className={cx('text-mute', className)}>{children}</Tag>;
}

/** Small uppercase label above a value ("BILLED TO", "PHONE", product kind). */
export function Eyebrow({ className, children }) {
    return <span className={cx('text-xs font-semibold uppercase tracking-wide text-mute', className)}>{children}</span>;
}
