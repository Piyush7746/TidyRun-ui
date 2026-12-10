import { cx } from '@/lib/format';
import { Card } from './Card';

export function EmptyState({ title, body, action, className }) {
    return (
        <Card padding="none" className={cx('flex flex-col items-center gap-3 p-8 text-center', className)}>
            <p className="font-semibold">{title}</p>
            {body && <p className="max-w-sm text-sm text-mute">{body}</p>}
            {action}
        </Card>
    );
}
