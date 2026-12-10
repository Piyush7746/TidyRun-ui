import { describe, it, expect, vi } from 'vitest';
import { render, renderHook, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SignUpForm } from '@/components/auth/SignUpForm';
import { useForm } from '@/hooks/useForm';
import { signUpSchema } from '@/lib/validation';

// Small harness: the real useForm hook wired to the dumb form.
function Harness({ onSubmit }) {
    const form = useForm({ schema: signUpSchema, initialValues: { fullName: '', email: '', password: '', confirmPassword: '' } });
    return <SignUpForm form={form} onSubmit={onSubmit} />;
}

describe('SignUpForm', () => {
    it('shows field errors and does not submit when empty', async () => {
        const onSubmit = vi.fn();
        render(<Harness onSubmit={onSubmit} />);
        await userEvent.click(screen.getByRole('button', { name: 'Create account' }));
        expect(onSubmit).not.toHaveBeenCalled();
        expect(screen.getByText(/Enter your full name/)).toBeInTheDocument();
        expect(screen.getByText('Enter your email.')).toBeInTheDocument();
    });

    it('submits clean values when everything is valid', async () => {
        const onSubmit = vi.fn();
        render(<Harness onSubmit={onSubmit} />);
        await userEvent.type(screen.getByLabelText('Full name'), 'Piyush Singh');
        await userEvent.type(screen.getByLabelText('Email'), 'piyush@example.com');
        await userEvent.type(screen.getByLabelText('Password'), 'secret12');
        await userEvent.type(screen.getByLabelText('Confirm password'), 'secret12');
        await userEvent.click(screen.getByRole('button', { name: 'Create account' }));
        expect(onSubmit).toHaveBeenCalledWith({ fullName: 'Piyush Singh', email: 'piyush@example.com', password: 'secret12', confirmPassword: 'secret12' });
    });

    it('shows a busy label while submitting', () => {
        const { result } = renderHook(() => useForm({ schema: signUpSchema, initialValues: {} }));
        render(<SignUpForm form={result.current} onSubmit={() => { }} busy />);
        expect(screen.getByRole('button', { name: 'Creating account…' })).toBeDisabled();
    });
});
