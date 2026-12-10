'use client';

import { ProfileEditForm } from '@/components/profile/ProfileEditForm';
import { useToast } from '@/contexts/ToastContext';
import { useForm } from '@/hooks/useForm';
import { useUpdateProfile } from '@/hooks/useProfile';
import { profileSchema } from '@/lib/validation';

// Owns the edit form state and the save mutation. Mounted only while editing,
// so it always starts from the latest saved profile.
export function ProfileEditPanel({ profile, email, onDone }) {
    const toast = useToast();
    const update = useUpdateProfile();
    const form = useForm({
        schema: profileSchema,
        initialValues: {
            fullName: profile?.fullName || '',
            avatarUrl: profile?.avatarUrl || '',
            homeProvince: profile?.homeProvince || 'NL',
        },
    });

    const save = (values) => update.mutate(values, {
        onSuccess: () => { toast('Profile saved'); onDone(); },
    });

    return <ProfileEditForm form={form} email={email} onSubmit={save} onCancel={onDone} busy={update.isPending} error={update.error} />;
}
