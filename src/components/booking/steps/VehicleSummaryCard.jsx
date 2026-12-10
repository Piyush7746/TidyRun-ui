import { SectionCard, TextButton } from '@/components/ui';

export function VehicleSummaryCard({ vehicle, changeHref }) {
    return (
        <SectionCard title="Vehicle">
            <div className="flex items-center justify-between gap-3">
                <span>{vehicle ? `${vehicle.displayName} · ${vehicle.type}` : 'No vehicle selected'}</span>
                <TextButton href={changeHref}>Change</TextButton>
            </div>
        </SectionCard>
    );
}
