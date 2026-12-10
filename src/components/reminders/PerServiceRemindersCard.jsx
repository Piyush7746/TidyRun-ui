import { SectionCard } from '@/components/ui';
import { ServiceReminderRow } from './ServiceReminderRow';

export function PerServiceRemindersCard({ services, defaultDays, onChange }) {
    return (
        <SectionCard title="Per service" className="gap-4">
            {services.map((row) => (
                <ServiceReminderRow key={row.category} row={row} defaultDays={defaultDays} onChange={(v) => onChange(row.category, v)} />
            ))}
        </SectionCard>
    );
}
