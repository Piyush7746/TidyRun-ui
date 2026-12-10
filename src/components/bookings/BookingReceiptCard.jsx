import { Card, Thumbnail } from '@/components/ui';
import { money } from '@/lib/format';

/** Service, when/where and amount paid (confirmation page). */
export function BookingReceiptCard({ booking: b }) {
    return (
        <Card padding="md" className="flex w-full flex-col gap-3 text-left">
            <div className="flex items-center gap-4">
                <Thumbnail src={b.image} />
                <div className="flex flex-col">
                    <b>{b.serviceName}</b>
                    <span className="text-sm text-mute">{b.summary}</span>
                </div>
            </div>
            <div className="flex flex-col gap-1 border-t border-line pt-3 text-[15px]">
                <span>{b.whenText}</span>
                <span className="text-mute">{b.addressText}</span>
            </div>
            <div className="flex justify-between border-t border-line pt-3">
                <span className="text-mute">Paid · {b.paymentMethod}</span>
                <b>{money(b.total)}</b>
            </div>
        </Card>
    );
}
