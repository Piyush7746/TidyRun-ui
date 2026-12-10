import { inputClass } from './inputClass';

export function Textarea({ invalid, className, ...props }) {
    return <textarea className={inputClass(invalid, `min-h-24 resize-y ${className || ''}`)} aria-invalid={invalid || undefined} {...props} />;
}
