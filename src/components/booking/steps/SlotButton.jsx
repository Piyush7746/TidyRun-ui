import { cx } from '@/lib/format';

export function SlotButton({ slot, selected, onClick }) {
    return (
        <button
            type="button"
            aria-pressed={selected}
            onClick={onClick}
            className={cx('rounded-xl border py-3 font-semibold', selected ? 'border-accent bg-accent text-white' : 'border-line bg-white', !slot.available && 'line-through opacity-40')}
        >
            {slot.label}
        </button>
    );
}
