'use client';

import { Printer } from 'lucide-react';
import { Button } from '@/components/ui';
import { useRebook } from '@/hooks/useRebook';

export function InvoiceActions({ booking }) {
    const rebook = useRebook();
    return (
        <div className="no-print flex flex-wrap gap-2.5">
            <Button variant="secondary" onClick={() => window.print()}><Printer className="h-4 w-4" />Download PDF</Button>
            <Button onClick={() => rebook(booking)}>Book again</Button>
            <Button variant="ghost" href="/bookings">Back to bookings</Button>
        </div>
    );
}
