import { cx } from '@/lib/format';
import { CheckboxMark } from './CheckboxMark';

/** Checkbox card row (partial-clean areas & extras). */
export function CheckRow({ checked, onToggle, title, description, aside }) {
    return (
        <button
            type="button"
            role="checkbox"
            aria-checked={checked}
            onClick={onToggle}
            className={cx('flex w-full items-start gap-3 rounded-xl border p-3.5 text-left', checked ? 'border-accent bg-accent-soft' : 'border-line bg-white hover:border-line-strong')}
        >
            <CheckboxMark checked={checked} />
            <span className="flex min-w-0 flex-1 flex-col">
                <span className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold">{title}</span>
                    {aside && <span className="flex-none text-sm text-mute">{aside}</span>}
                </span>
                {description && <span className="text-sm text-mute">{description}</span>}
            </span>
        </button>
    );
}
