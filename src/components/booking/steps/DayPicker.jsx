import { DayButton } from './DayButton';

/** Horizontally scrolling row of days. */
export function DayPicker({ days, selectedDate, onSelect }) {
    return (
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="listbox" aria-label="Day">
            {days.map((d) => <DayButton key={d.date} day={d} selected={d.date === selectedDate} onClick={() => onSelect(d)} />)}
        </div>
    );
}
