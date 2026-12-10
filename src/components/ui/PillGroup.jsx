import { Pill } from './Pill';

/**
 * Single-choice row of Pills.
 * `options` is an array of strings or `{ value, label, sub }`.
 */
export function PillGroup({ label, options, value, onChange }) {
    const items = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
    return (
        <div className="flex flex-col gap-2">
            {label && <span className="text-sm font-semibold">{label}</span>}
            <div className="flex flex-wrap gap-2" role="group" aria-label={typeof label === 'string' ? label : undefined}>
                {items.map((o) => (
                    <Pill key={o.value} selected={value === o.value} sub={o.sub} onClick={() => onChange(o.value)}>{o.label}</Pill>
                ))}
            </div>
        </div>
    );
}
