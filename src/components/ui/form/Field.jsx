import { cx } from '@/lib/format';

/**
 * Label above a control, then hint or error underneath.
 * Pass `htmlFor` (the control's id) so the label names only the input — not
 * buttons inside it (like the password show/hide toggle) or the hint text.
 */
export function Field({ label, htmlFor, hint, error, className, children }) {
    return (
        <div className={cx('flex min-w-0 flex-col gap-1.5', className)}>
            <label htmlFor={htmlFor} className="text-sm font-semibold">{label}</label>
            {children}
            {error
                ? <span role="alert" className="text-xs font-medium text-danger">{error}</span>
                : hint && <span className="text-xs text-mute">{hint}</span>}
        </div>
    );
}
