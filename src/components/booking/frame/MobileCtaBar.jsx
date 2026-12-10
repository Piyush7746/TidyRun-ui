import { money } from '@/lib/format';
import { StepCtaButton } from './StepCtaButton';

/** Fixed bottom bar with the total and the CTA (phones). */
export function MobileCtaBar({ quote, cta }) {
    const q = quote?.data;
    return (
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-line bg-white px-4 py-3 pb-[calc(12px+env(safe-area-inset-bottom))] md:hidden">
            <div className="flex min-w-0 flex-1 flex-col">
                <span className="font-display text-xl font-bold tabular-nums">{q ? money(q.total) : '—'}</span>
                <span className="truncate text-xs text-mute">{q ? `incl. ${money(q.tax)} ${q.taxLabel}` : 'Pricing…'}</span>
            </div>
            <StepCtaButton cta={cta} />
        </div>
    );
}
