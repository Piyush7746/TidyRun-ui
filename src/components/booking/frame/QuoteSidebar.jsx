import { Card, ErrorNote, PriceSummary, Spinner } from '@/components/ui';
import { StepCtaButton } from './StepCtaButton';

/** Sticky "Your quote" card with the CTA (desktop). `quote` is a TanStack query result. */
export function QuoteSidebar({ quote, cta, extra }) {
    const q = quote?.data;
    return (
        <aside className="sticky top-24 hidden flex-[1_1_300px] md:block">
            <Card padding="md" className="flex flex-col gap-4">
                <h3 className="font-display text-lg font-bold">Your quote</h3>
                {q ? <PriceSummary lines={q.lines} subtotal={q.subtotal} tax={q.tax} total={q.total} taxLabel={q.taxLabel} loading={quote.isFetching} />
                    : quote?.isPending && <div className="flex items-center gap-2 text-mute"><Spinner /> Pricing…</div>}
                <ErrorNote error={quote?.error} />
                {extra}
                {cta.hint && <p className="text-sm text-danger">{cta.hint}</p>}
                <StepCtaButton cta={cta} fullWidth />
            </Card>
        </aside>
    );
}
