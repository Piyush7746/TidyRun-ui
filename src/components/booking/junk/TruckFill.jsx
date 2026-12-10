import { Truck } from 'lucide-react';

/** Truck icon + fill bar showing how full the load is. */
export function TruckFill({ percent }) {
    return (
        <div className="flex items-center gap-3" aria-hidden="true">
            <Truck className="h-8 w-8 flex-none text-mute" />
            <div className="h-3 flex-1 overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${percent}%` }} />
            </div>
        </div>
    );
}
