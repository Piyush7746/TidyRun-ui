import { Button, Card, Photo } from '@/components/ui';
import { SERVICE_WORD } from '@/constants';
import { money } from '@/lib/format';

/** "Your last deep cleaning was 32 days ago — ready to book again?" */
export function RebookReminderBanner({ booking: b, onRebook }) {
    return (
        <Card tone="warn" padding="sm" className="flex flex-wrap items-center gap-4">
            <Photo src={b.image} alt="" className="h-16 w-16 flex-none rounded-xl" sizes="64px" />
            <div className="flex min-w-[220px] flex-1 flex-col gap-0.5">
                <span className="text-xs font-bold uppercase tracking-wide text-warn">Rebook reminder</span>
                <b>Your last {SERVICE_WORD[b.category]} was {b.reminder?.daysSince} days ago — ready to book again?</b>
                <span className="text-sm text-mute">{b.summary} · {money(b.total)}</span>
            </div>
            <div className="flex gap-2">
                <Button onClick={onRebook}>Book again</Button>
                <Button variant="secondary" href="/profile/reminders">Adjust</Button>
            </div>
        </Card>
    );
}
