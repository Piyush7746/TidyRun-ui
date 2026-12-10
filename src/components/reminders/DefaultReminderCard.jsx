import { Segmented, SectionCard } from '@/components/ui';
import { CADENCE_OPTIONS } from './cadences';

export function DefaultReminderCard({ value, onChange }) {
    return (
        <SectionCard title="Default for all services">
            <Segmented ariaLabel="Default reminder" value={value} onChange={onChange} options={CADENCE_OPTIONS} />
        </SectionCard>
    );
}
