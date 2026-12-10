import { cx } from '@/lib/format';

export function DayButton({ day, selected, onClick }) {
    return (
        <button
            type="button"
            role="option"
            aria-selected={selected}
            aria-disabled={day.closed}
            onClick={onClick}
            className={cx('flex w-[62px] flex-none flex-col items-center rounded-xl border py-2.5', selected ? 'border-accent bg-accent text-white' : 'border-line bg-white', day.closed && 'opacity-35')}
        >
            <span className="text-xs font-semibold">{day.dow}</span>
            <span className="font-display text-xl font-bold">{day.day}</span>
            <span className="text-xs">{day.month}</span>
        </button>
    );
}
