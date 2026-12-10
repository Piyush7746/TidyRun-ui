import { Badge } from '@/components/ui';

const STATUS = { CONFIRMED: ['success', 'Confirmed'], COMPLETED: ['neutral', 'Completed'], CANCELLED: ['danger', 'Cancelled'] };

export function StatusBadge({ status }) {
    const [tone, label] = STATUS[status] || ['neutral', status];
    return <Badge tone={tone}>{label}</Badge>;
}
