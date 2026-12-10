import { cx } from '@/lib/format';

/** Toggle chip. `included` shows it green and locked-looking (package already includes it). */
export function Pill({ selected, onClick, children, sub, included, className }) {
    return (
        <button
            type="button"
            aria-pressed={selected || included}
            onClick={onClick}
            className={cx(
                'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors',
                included ? 'border-success-line bg-success-soft text-success'
                    : selected ? 'border-ink bg-ink text-white' : 'border-line-strong bg-white text-ink hover:border-ink',
                className,
            )}
        >
            <span aria-hidden="true">{included || selected ? '✓' : '+'}</span>
            {children}
            {sub && <span className={cx('font-medium', selected && !included ? 'text-white/75' : 'text-mute')}>{sub}</span>}
        </button>
    );
}
