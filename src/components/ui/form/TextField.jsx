import { useId } from 'react';
import { Field } from './Field';
import { Input } from './Input';
import { PasswordInput } from './PasswordInput';
import { Textarea } from './Textarea';

/**
 * Field + input in one. Spread a `form.field('name')` binding into it:
 *   <TextField label="Email" type="email" {...form.field('email')} />
 * `multiline` renders a textarea; type="password" gets a show/hide toggle.
 */
export function TextField({ label, hint, error, className, multiline, type, id, ...inputProps }) {
    const autoId = useId();
    const inputId = id || autoId;
    const Control = multiline ? Textarea : type === 'password' ? PasswordInput : Input;
    return (
        <Field label={label} htmlFor={inputId} hint={hint} error={error} className={className}>
            <Control id={inputId} type={multiline ? undefined : type} invalid={!!error} {...inputProps} />
        </Field>
    );
}
