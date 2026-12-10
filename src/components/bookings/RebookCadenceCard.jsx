import { Card, PillGroup } from '@/components/ui';
import { CADENCE_OPTIONS } from '@/components/reminders/cadences';

/** "Remind me to rebook this service: 30 / 60 / 90 days / Never". */
export function RebookCadenceCard({ value, onChange }) {
    return (
        <Card padding="md" className="flex w-full flex-col gap-3 text-left">
            <PillGroup label={<b className="text-base">Remind me to rebook this service</b>} options={CADENCE_OPTIONS} value={value} onChange={onChange} />
        </Card>
    );
}
