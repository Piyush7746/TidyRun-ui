import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProfileEditForm } from '@/components/profile/ProfileEditForm';
import { useForm } from '@/hooks/useForm';
import { profileSchema } from '@/lib/validation';

function Harness({ onSubmit, onCancel = () => { } }) {
    const form = useForm({ schema: profileSchema, initialValues: { fullName: 'Piyush Singh', avatarUrl: '', homeProvince: 'NL' } });
    return <ProfileEditForm form={form} email="piyush@example.com" onSubmit={onSubmit} onCancel={onCancel} />;
}

describe('ProfileEditForm', () => {
    it('prefills values and shows the email read-only', () => {
        render(<Harness onSubmit={() => { }} />);
        expect(screen.getByLabelText('Full name')).toHaveValue('Piyush Singh');
        expect(screen.getByDisplayValue('piyush@example.com')).toBeDisabled();
    });

    it('saves a new name and province', async () => {
        const onSubmit = vi.fn();
        render(<Harness onSubmit={onSubmit} />);
        const name = screen.getByLabelText('Full name');
        await userEvent.clear(name);
        await userEvent.type(name, 'P. Singh');
        await userEvent.click(screen.getByRole('button', { name: /ON/ }));
        await userEvent.click(screen.getByRole('button', { name: 'Save changes' }));
        expect(onSubmit).toHaveBeenCalledWith({ fullName: 'P. Singh', avatarUrl: '', homeProvince: 'ON' });
    });

    it('rejects a non-http photo URL', async () => {
        const onSubmit = vi.fn();
        render(<Harness onSubmit={onSubmit} />);
        await userEvent.type(screen.getByLabelText('Photo URL (optional)'), 'ftp://x');
        await userEvent.click(screen.getByRole('button', { name: 'Save changes' }));
        expect(onSubmit).not.toHaveBeenCalled();
        expect(screen.getByText(/http:\/\/ or https:\/\//)).toBeInTheDocument();
    });

    it('calls onCancel', async () => {
        const onCancel = vi.fn();
        render(<Harness onSubmit={() => { }} onCancel={onCancel} />);
        await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
        expect(onCancel).toHaveBeenCalled();
    });
});
