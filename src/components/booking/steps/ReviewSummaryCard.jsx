import { DefinitionRow, SectionCard } from '@/components/ui';

/** "Review your booking" list. `rows` = [{ label, value, editHref }]. */
export function ReviewSummaryCard({ rows }) {
    return (
        <SectionCard title="Review your booking">
            <dl className="flex flex-col divide-y divide-line">
                {rows.map((r) => <DefinitionRow key={r.label} {...r} />)}
            </dl>
        </SectionCard>
    );
}
