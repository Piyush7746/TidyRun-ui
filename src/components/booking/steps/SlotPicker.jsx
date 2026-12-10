import { SlotButton } from './SlotButton';

/** Time slots for one day; full slots are struck through. */
export function SlotPicker({ day, selectedTime, onSelect }) {
    if (!day) return <p className="py-4 text-center text-mute">Choose a day to see open slots</p>;
    return (
        <div className="flex flex-col gap-2">
            <span className="font-semibold">{day.label}</span>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {day.slots.map((s) => <SlotButton key={s.time} slot={s} selected={s.time === selectedTime} onClick={() => onSelect(s)} />)}
            </div>
        </div>
    );
}
