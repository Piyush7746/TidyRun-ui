import { cx } from '@/lib/format';

/** Segmented control / tabs: `options` = [{ value, label }]. */
export function Segmented({ options, value, onChange, className, ariaLabel }) {
    return (
        <div role="tablist" aria-label={ariaLabel} className={cx('flex rounded-[10px] bg-panel p-1', className)}>
            {options.map((o) => (
                <button
                    key={o.value}
                    type="button"
                    role="tab"
                    aria-selected={value === o.value}
                    onClick={() => onChange(o.value)}
                    className={cx('flex-1 rounded-lg px-3 py-2 text-sm font-semibold transition', value === o.value ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,.12)]' : 'text-mute hover:text-ink')}
                >
                    {o.label}
                </button>
            ))}
        </div>
    );
}
