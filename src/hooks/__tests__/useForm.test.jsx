import { describe, it, expect, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { z } from 'zod';
import { useForm } from '@/hooks/useForm';

const schema = z.object({ name: z.string().min(1, 'Required') });

describe('useForm', () => {
    it('blocks submit and reports errors when invalid', () => {
        const onValid = vi.fn();
        const { result } = renderHook(() => useForm({ schema, initialValues: { name: '' } }));
        act(() => result.current.handleSubmit(onValid)());
        expect(onValid).not.toHaveBeenCalled();
        expect(result.current.field('name').error).toBe('Required');
    });

    it('clears a field error on change and submits parsed values', () => {
        const onValid = vi.fn();
        const { result } = renderHook(() => useForm({ schema, initialValues: { name: '' } }));
        act(() => result.current.handleSubmit(onValid)());
        act(() => result.current.field('name').onChange({ target: { value: 'Piyush' } }));
        expect(result.current.field('name').error).toBeUndefined();
        act(() => result.current.handleSubmit(onValid)());
        expect(onValid).toHaveBeenCalledWith({ name: 'Piyush' });
    });
});
