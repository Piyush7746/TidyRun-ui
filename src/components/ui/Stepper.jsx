import { Minus, Plus } from 'lucide-react';

/** − qty + stepper. */
export function Stepper({ value, min = 0, max = 10, onChange, label }) {
    return (
        <div className="inline-flex items-center gap-1 rounded-[10px] border border-line-strong bg-white" role="group" aria-label={label}>
            <button type="button" aria-label="Decrease" disabled={value <= min} onClick={() => onChange(value - 1)} className="p-2 text-ink disabled:text-[#c5cad1]">
                <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-6 text-center font-semibold tabular-nums">{value}</span>
            <button type="button" aria-label="Increase" disabled={value >= max} onClick={() => onChange(value + 1)} className="p-2 text-ink disabled:text-[#c5cad1]">
                <Plus className="h-4 w-4" />
            </button>
        </div>
    );
}
