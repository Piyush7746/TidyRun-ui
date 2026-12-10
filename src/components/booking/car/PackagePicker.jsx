import { Badge, CheckList, OptionCard, OptionGrid, SectionCard } from '@/components/ui';

/** Packages with their price for this vehicle size and what each includes. */
export function PackagePicker({ packages, value, onChange, sizeMultiplier }) {
    return (
        <SectionCard title="3. Package">
            <OptionGrid label="Package">
                {packages.map((p) => (
                    <OptionCard
                        key={p.key}
                        selected={value === p.key}
                        onSelect={() => onChange(p.key)}
                        title={<span className="flex items-center gap-2">{p.label}{p.popular && <Badge>Most popular</Badge>}</span>}
                        aside={`$${Math.round(p.price * sizeMultiplier)}`}
                        description={p.tag}
                    >
                        <CheckList items={p.includes} size="sm" className="mt-1.5 gap-1" />
                    </OptionCard>
                ))}
            </OptionGrid>
        </SectionCard>
    );
}
