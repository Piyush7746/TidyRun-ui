import { CircleCheck } from 'lucide-react';
import { Button } from '@/components/ui';

export function ContactSuccess({ name, email, ticket, onReset }) {
    return (
        <div className="flex flex-col items-start gap-3">
            <CircleCheck className="h-9 w-9 text-success" aria-hidden="true" />
            <h3 className="font-display text-xl font-bold">Thanks, {name.split(' ')[0]}!</h3>
            <p className="text-mute">Ticket {ticket} — we&apos;ll reply to {email} within one business day.</p>
            <Button variant="secondary" onClick={onReset}>Send another message</Button>
        </div>
    );
}
