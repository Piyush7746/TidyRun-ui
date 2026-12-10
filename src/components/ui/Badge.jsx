import { cx } from '@/lib/format';

const TONES = {
    accent: 'bg-accent-soft text-accent-dark',
    success: 'bg-success-soft text-success',
    warn: 'bg-warn-soft text-warn',
    neutral: 'bg-panel text-mute',
    danger: 'bg-[#fbecea] text-danger',
    dark: 'bg-ink text-white',
};

export function Badge({ tone = 'accent', className, children }) {
    return <span className={cx('inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold', TONES[tone], className)}>{children}</span>;
}
