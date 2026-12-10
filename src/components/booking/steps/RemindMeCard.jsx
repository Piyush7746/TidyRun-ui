import { Checkbox, SectionCard } from '@/components/ui';

export function RemindMeCard({ checked, onChange, cadenceDays }) {
    return (
        <SectionCard>
            <Checkbox checked={checked} onChange={onChange}>
                Remind me to rebook {cadenceDays ? `in ${cadenceDays} days` : '(reminders are off — this turns them on)'}
            </Checkbox>
        </SectionCard>
    );
}
