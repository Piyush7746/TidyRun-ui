import { CheckRow, SectionCard } from '@/components/ui';

/** Titled list of CheckRows. `items` = [{ key, label, desc, aside }]. */
export function CheckRowList({ title, items, checked, onToggle }) {
    return (
        <SectionCard title={title}>
            <div className="flex flex-col gap-2">
                {items.map((i) => <CheckRow key={i.key} checked={!!checked?.[i.key]} onToggle={() => onToggle(i.key)} title={i.label} description={i.desc} aside={i.aside} />)}
            </div>
        </SectionCard>
    );
}
