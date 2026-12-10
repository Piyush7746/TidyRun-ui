import { Badge, TextButton } from '@/components/ui';

/** One saved record: label (+ tag) and a muted line, with Edit. */
export function RecordListItem({ label, sub, tag, onEdit }) {
    return (
        <li className="flex items-center gap-3 py-3">
            <div className="flex min-w-0 flex-1 flex-col">
                <span className="flex items-center gap-2 font-semibold">{label}{tag && <Badge tone="neutral">{tag}</Badge>}</span>
                {sub && <span className="truncate text-sm text-mute">{sub}</span>}
            </div>
            <TextButton onClick={onEdit}>Edit</TextButton>
        </li>
    );
}
