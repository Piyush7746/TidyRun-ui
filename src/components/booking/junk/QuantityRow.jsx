import { Stepper } from '@/components/ui';

/** "Label (+ note)  [− n +]" row. */
export function QuantityRow({ label, note, value, min, max, onChange, stepperLabel }) {
    return (
        <div className="flex flex-wrap items-center gap-3 pt-1">
            <div className="flex flex-col">
                <span className="font-semibold">{label}</span>
                {note && <span className="text-sm text-mute">{note}</span>}
            </div>
            <Stepper label={stepperLabel || label} value={value} min={min} max={max} onChange={onChange} />
        </div>
    );
}
