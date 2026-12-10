'use client';

import { useCallback, useState } from 'react';
import { fieldErrors } from '@/lib/validation';

/**
 * Tiny form-state hook used by every form.
 *
 *   const form = useForm({ schema: signInSchema, initialValues: { email: '', password: '' } });
 *   <form onSubmit={form.handleSubmit((values) => signIn(values))}>
 *     <TextField label="Email" {...form.field('email')} />
 *
 * `field(name)` returns { name, value, onChange, error } for inputs.
 * `handleSubmit(fn)` validates with the zod schema and calls fn(parsedValues) only when valid.
 */
export function useForm({ schema, initialValues }) {
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState({});

    const setField = useCallback((name, value) => {
        setValues((v) => ({ ...v, [name]: value }));
        setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e));
    }, []);

    const field = (name) => ({
        name,
        value: values[name] ?? '',
        onChange: (e) => setField(name, e.target.value),
        error: errors[name],
    });

    const handleSubmit = (onValid) => (e) => {
        e?.preventDefault();
        const result = schema ? schema.safeParse(values) : { success: true, data: values };
        if (!result.success) {
            setErrors(fieldErrors(result.error));
            return;
        }
        setErrors({});
        onValid(result.data);
    };

    const reset = useCallback((next = initialValues) => {
        setValues(next);
        setErrors({});
    }, [initialValues]);

    return { values, errors, setField, field, handleSubmit, reset };
}
