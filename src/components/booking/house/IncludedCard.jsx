import { CheckList, SectionCard } from '@/components/ui';

export function IncludedCard({ title, note, items }) {
    return (
        <SectionCard title={title} note={note}>
            <CheckList items={items} columns={2} />
        </SectionCard>
    );
}
