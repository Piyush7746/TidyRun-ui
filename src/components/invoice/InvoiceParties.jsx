import { InfoItem } from '@/components/ui';

export function InvoiceParties({ customerName, customerEmail, booking: b }) {
    return (
        <div className="grid gap-4 sm:grid-cols-2">
            <InfoItem label="Billed to" value={customerName || customerEmail} detail={customerEmail} />
            <InfoItem label="Service address" value={b.addressText} detail={`${b.serviceName} · ${b.whenText}`} />
        </div>
    );
}
