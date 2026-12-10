import { CheckboxMark } from './CheckboxMark';

/** Inline checkbox with a label (no card border). */
export function Checkbox({ checked, onChange, children }) {
    return (
        <button type="button" role="checkbox" aria-checked={checked} onClick={() => onChange(!checked)} className="flex items-center gap-3 text-left">
            <CheckboxMark checked={checked} />
            <span>{children}</span>
        </button>
    );
}
