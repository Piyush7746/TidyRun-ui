import { LogoMark } from '@/components/layout/LogoMark';
import { formatDate } from '@/lib/format';

export function InvoiceHeader({ reference, date }) {
    return (
        <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                    <LogoMark />
                    <span className="font-display text-xl font-bold">TidyRun</span>
                </div>
                <span className="text-sm text-mute">St. John&apos;s, NL · HST #00000 0000 RT0001</span>
            </div>
            <div className="flex flex-col items-end">
                <span className="font-display text-2xl font-bold">Invoice {reference}</span>
                <span className="text-sm text-mute">{formatDate(date)}</span>
            </div>
        </div>
    );
}
