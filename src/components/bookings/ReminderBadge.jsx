import { Badge } from '@/components/ui';

/** "Rebook in 12 days" / "Due now" badge on past bookings. */
export function ReminderBadge({ reminder }) {
    if (!reminder) return null;
    const tone = reminder.daysLeft == null ? 'neutral' : reminder.daysLeft <= 0 ? 'warn' : 'accent';
    return <Badge tone={tone}>{reminder.text}</Badge>;
}
