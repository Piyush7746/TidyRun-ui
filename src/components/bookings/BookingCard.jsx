import { Card, Thumbnail } from '@/components/ui';
import { money } from '@/lib/format';

/** Booking with photo, title (+ badge), summary, a muted meta line, price, and an actions row. */
export function BookingCard({ booking: b, badge, meta, actions }) {
    return (
        <Card padding="sm" className="flex flex-col gap-3">
            <div className="flex items-start gap-4">
                <Thumbnail src={b.image} />
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <div className="flex flex-wrap items-center gap-2"><b>{b.serviceName}</b>{badge}</div>
                    <span className="text-sm">{b.summary}</span>
                    <span className="text-sm text-mute">{meta}</span>
                </div>
                <span className="font-display text-lg font-bold">{money(b.total)}</span>
            </div>
            {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </Card>
    );
}
