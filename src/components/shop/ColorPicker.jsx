import { ColorDot } from '@/components/ui';
import { cx } from '@/lib/format';

/** Round swatches; the selected one gets a ring. */
export function ColorPicker({ colors, value, onChange }) {
    return (
        <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold">Colour · {value}</span>
            <div className="flex gap-2">
                {colors.map((c) => (
                    <button
                        key={c.name}
                        type="button"
                        aria-label={c.name}
                        aria-pressed={value === c.name}
                        onClick={() => onChange(c.name)}
                        className={cx('h-9 w-9 rounded-full border-2 p-0.5', value === c.name ? 'border-ink' : 'border-transparent')}
                    >
                        <ColorDot name={c.name} hex={c.hex} size="fill" />
                    </button>
                ))}
            </div>
        </div>
    );
}
