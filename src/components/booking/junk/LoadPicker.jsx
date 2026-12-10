import { OptionCard, OptionGrid, SectionCard } from '@/components/ui';
import { TruckFill } from './TruckFill';

export function LoadPicker({ loads, value, onChange }) {
    const load = loads.find((l) => l.key === value) || loads[0];
    return (
        <SectionCard title="1. How much are we hauling?">
            <TruckFill percent={load.fill} />
            <OptionGrid label="Load size">
                {loads.map((l) => <OptionCard key={l.key} selected={value === l.key} onSelect={() => onChange(l.key)} title={l.label} description={l.desc} aside={l.sub || `$${l.price}`} />)}
            </OptionGrid>
        </SectionCard>
    );
}
