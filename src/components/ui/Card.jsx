import { cx } from '@/lib/format';

const PADDING = { none: '', sm: 'p-4', md: 'p-5', lg: 'p-6' };
const TONES = {
    default: 'border-line bg-white',
    accent: 'border-line bg-accent-soft',
    success: 'border-success-line bg-success-soft',
    warn: 'border-[oklch(0.85_0.08_60)] bg-warn-soft',
    muted: 'border-line bg-panel',
};

/** Rounded white surface. `as` lets it render as a Link/section, `hoverable` adds a lift on hover. */
export function Card({ as: Tag = 'div', padding = 'none', tone = 'default', hoverable, className, children, ...props }) {
    return (
        <Tag
            className={cx('rounded-2xl border', TONES[tone], PADDING[padding], hoverable && 'transition-shadow hover:shadow-[0_6px_20px_rgba(20,30,40,.06)]', className)}
            {...props}
        >
            {children}
        </Tag>
    );
}
