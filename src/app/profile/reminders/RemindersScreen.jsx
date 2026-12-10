'use client';

import { ErrorNote, LoadingBlock, PageHeader } from '@/components/ui';
import { NotificationPreview } from '@/components/reminders/NotificationPreview';
import { DefaultReminderCard } from '@/components/reminders/DefaultReminderCard';
import { PerServiceRemindersCard } from '@/components/reminders/PerServiceRemindersCard';
import { ChannelsCard } from '@/components/reminders/ChannelsCard';
import { useReminderSettings, useUpdateReminderSettings, useSetServiceReminder } from '@/hooks/useReminders';
import { useMyProfile } from '@/hooks/useProfile';
import { SERVICE_WORD } from '@/constants';

const previewBody = (settings) => {
    const house = settings.services.find((x) => x.category === 'house');
    return house?.effectiveDays
        ? `Your last ${SERVICE_WORD.house} was ${house.effectiveDays} days ago — ready to book again?`
        : 'Reminders are off for house cleaning.';
};

export function RemindersScreen() {
    const { data: s, isPending, error } = useReminderSettings();
    const { data: profile } = useMyProfile();
    const updateSettings = useUpdateReminderSettings();
    const setService = useSetServiceReminder();

    if (isPending) return <LoadingBlock />;
    if (!s) return <ErrorNote error={error} />;

    const setDefault = (v) => updateSettings.mutate({ input: v === 'never' ? { defaultNever: true } : { defaultDays: Number(v) } });
    const setChannel = (key, on) => updateSettings.mutate({ input: { [key]: on } });

    return (
        <div className="flex flex-col gap-4">
            <PageHeader title="Rebook reminders" subtitle="We'll nudge you after each completed service." />
            <ErrorNote error={updateSettings.error || setService.error} />
            <NotificationPreview title="Time for another deep clean?" body={previewBody(s)} />
            <DefaultReminderCard value={s.defaultDays ? String(s.defaultDays) : 'never'} onChange={setDefault} />
            <PerServiceRemindersCard services={s.services} defaultDays={s.defaultDays} onChange={(category, setting) => setService.mutate({ category, setting })} />
            <ChannelsCard channels={s.channels} email={profile?.me?.email} onChange={setChannel} />
        </div>
    );
}
