'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, LoadingBlock, PageHeader } from '@/components/ui';
import { RecordFormModal } from '@/components/account/RecordFormModal';
import { ProfileSummaryCard } from '@/components/profile/ProfileSummaryCard';
import { AddressListCard } from '@/components/profile/AddressListCard';
import { PhoneListCard } from '@/components/profile/PhoneListCard';
import { VehicleListCard } from '@/components/profile/VehicleListCard';
import { AccountLinksCard } from '@/components/profile/AccountLinksCard';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { useMyProfile } from '@/hooks/useProfile';
import { useAddresses, usePhones, useVehicles } from '@/hooks/useAccount';
import { useReminderSettings } from '@/hooks/useReminders';
import { ProfileEditPanel } from './ProfileEditPanel';

const reminderText = (r) => (!r ? '…' : r.defaultDays ? `Every ${r.defaultDays} days` : 'Off');
const carePlanText = (plan) => (plan ? `${plan.name} · $${plan.monthlyPrice}/mo` : 'None');

// Parent for /profile: loads data, holds which panel/modal is open, stitches the cards together.
export function ProfileScreen() {
    const router = useRouter();
    const toast = useToast();
    const { user, signOut } = useAuth();
    const { data, isPending } = useMyProfile();
    const addresses = useAddresses();
    const phones = usePhones();
    const vehicles = useVehicles();
    const { data: reminders } = useReminderSettings();
    const [editing, setEditing] = useState(false);
    const [recordForm, setRecordForm] = useState(null); // { kind, record }

    if (isPending) return <LoadingBlock />;
    const profile = data?.myProfile;
    const email = data?.me?.email || user?.email;
    const openRecord = (kind) => (record = null) => setRecordForm({ kind, record });

    const logout = async () => {
        await signOut();
        toast('Signed out');
        router.push('/');
    };

    return (
        <div className="flex flex-col gap-4">
            <PageHeader title="Profile" />
            {editing
                ? <ProfileEditPanel profile={profile} email={email} onDone={() => setEditing(false)} />
                : <ProfileSummaryCard profile={profile} email={email} onEdit={() => setEditing(true)} />}

            <div className="grid gap-4 md:grid-cols-2">
                <AddressListCard addresses={addresses.data} loading={addresses.isPending} onAdd={() => openRecord('address')()} onEdit={openRecord('address')} />
                <PhoneListCard phones={phones.data} loading={phones.isPending} onAdd={() => openRecord('phone')()} onEdit={openRecord('phone')} />
                <VehicleListCard vehicles={vehicles.data} loading={vehicles.isPending} onAdd={() => openRecord('vehicle')()} onEdit={openRecord('vehicle')} />
            </div>

            <AccountLinksCard reminderText={reminderText(reminders)} carePlanText={carePlanText(profile?.carePlan)} />
            <div><Button variant="danger" onClick={logout}>Sign out</Button></div>

            {recordForm && <RecordFormModal open kind={recordForm.kind} record={recordForm.record} onClose={() => setRecordForm(null)} />}
        </div>
    );
}
