import { CircleCheck } from 'lucide-react';

/** Big green check + title + subtitle (booking confirmed, order placed). */
export function SuccessHeader({ title, subtitle }) {
    return (
        <div className="flex flex-col items-center gap-3 text-center">
            <CircleCheck className="h-14 w-14 text-success" aria-hidden="true" />
            <h1 className="font-display text-3xl font-bold tracking-[-0.02em]">{title}</h1>
            {subtitle && <p className="text-mute">{subtitle}</p>}
        </div>
    );
}
