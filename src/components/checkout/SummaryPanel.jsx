import { Card, ErrorNote, LoadingBlock, PriceSummary } from '@/components/ui';

/** Sticky "Order summary"/"Your quote" panel: prices, errors, then the action button(s). */
export function SummaryPanel({ title, quote, loading, error, children, className = '' }) {
    return (
        <Card padding="md" className={`flex flex-col gap-4 ${className}`}>
            <h3 className="font-display text-lg font-bold">{title}</h3>
            {quote ? <PriceSummary {...quote} loading={loading} /> : <LoadingBlock className="py-4" label="Pricing…" />}
            <ErrorNote error={error} />
            {children}
        </Card>
    );
}
