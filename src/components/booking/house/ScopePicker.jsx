import { OptionCard, OptionGrid, SectionCard } from '@/components/ui';

export function ScopePicker({ scopes, value, onChange }) {
    return (
        <SectionCard title="1. Type of clean">
            <OptionGrid label="Type of clean">
                {scopes.map((s) => <OptionCard key={s.key} selected={value === s.key} onSelect={() => onChange(s.key)} title={s.label} description={s.desc} aside={s.sub} />)}
            </OptionGrid>
        </SectionCard>
    );
}
