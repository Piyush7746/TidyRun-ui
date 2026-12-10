import { cx } from '@/lib/format';
import { RadioMark } from './RadioMark';

/** Radio-like card: title, description, price aside, optional extra content. */
export function OptionCard({ selected, onSelect, title, description, aside, children, className, disabled }) {
    return (
        <button
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={disabled}
            onClick={onSelect}
            className={cx(
                'flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50',
                selected ? 'border-accent bg-accent-soft' : 'border-line bg-white hover:border-line-strong',
                className,
            )}
        >
            <RadioMark checked={selected} />
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold">{title}</span>
                    {aside && <span className="flex-none text-sm font-semibold text-accent-dark">{aside}</span>}
                </span>
                {description && <span className="text-sm text-mute">{description}</span>}
                {children}
            </span>
        </button>
    );
}
