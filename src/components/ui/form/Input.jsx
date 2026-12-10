import { inputClass } from './inputClass';

export function Input({ invalid, className, ...props }) {
    return <input className={inputClass(invalid, className)} aria-invalid={invalid || undefined} {...props} />;
}
