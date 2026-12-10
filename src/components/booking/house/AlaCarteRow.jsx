import { Stepper } from '@/components/ui';

export function AlaCarteRow({ item, count, onChange }) {
    return (
        <div className="flex items-center gap-3 py-2.5">
            <div className="flex flex-1 flex-col">
                <span className="font-semibold">{item.label}</span>
                <span className="text-sm text-mute">${item.price}{item.max > 1 ? ' each' : ''}</span>
            </div>
            <Stepper label={item.label} value={count} min={0} max={item.max} onChange={onChange} />
        </div>
    );
}
