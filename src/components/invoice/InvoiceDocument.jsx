import { Card, PriceSummary } from '@/components/ui';
import { InvoiceHeader } from './InvoiceHeader';
import { InvoiceParties } from './InvoiceParties';

/** The printable invoice body. */
export function InvoiceDocument({ booking: b, customerName, customerEmail }) {
    return (
        <Card className="flex flex-col gap-6 p-7 print:border-0 print:p-0">
            <InvoiceHeader reference={b.reference} date={b.completedAt || b.scheduledDate} />
            <InvoiceParties booking={b} customerName={customerName} customerEmail={customerEmail} />
            <PriceSummary lines={b.lines} subtotal={b.subtotal} tax={b.tax} total={b.total} taxLabel={b.taxLabel} />
            <p className="text-sm text-mute">Paid · {b.paymentMethod}</p>
        </Card>
    );
}
