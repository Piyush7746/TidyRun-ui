import { OptionCard, OptionGrid, SectionCard } from '@/components/ui';

/** Property types. Partial cleans show "areas from $X"; whole-home shows the full price. */
export function PropertyPicker({ properties, value, onChange, partial, priceMultiplier }) {
    return (
        <SectionCard title="2. Property type">
            <OptionGrid label="Property type">
                {properties.map((p) => (
                    <OptionCard
                        key={p.key}
                        selected={value === p.key}
                        onSelect={() => onChange(p)}
                        title={p.label}
                        description={partial ? p.desc : `${p.desc} · ${p.baths} bath incl.`}
                        aside={partial ? `areas from $${Math.round(p.price * 0.15)}` : `$${Math.round(p.price * priceMultiplier)}`}
                    />
                ))}
            </OptionGrid>
        </SectionCard>
    );
}
