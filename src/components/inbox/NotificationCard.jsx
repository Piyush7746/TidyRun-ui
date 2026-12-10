import { Card } from '@/components/ui';
import { relativeTime, cx } from '@/lib/format';

/** One inbox item: unread dot, title, time, body, optional actions. */
export function NotificationCard({ notification: n, onOpen, actions }) {
    return (
        <Card padding="sm" tone={n.read ? 'default' : 'accent'} className="flex items-start gap-3" onClick={onOpen}>
            <span className={cx('mt-2 h-2 w-2 flex-none rounded-full', n.read ? 'bg-transparent' : 'bg-accent')} aria-label={n.read ? undefined : 'Unread'} />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <div className="flex justify-between gap-3"><b>{n.title}</b><span className="flex-none text-xs text-mute">{relativeTime(n.createdAt)}</span></div>
                <span className="text-sm text-mute">{n.body}</span>
                {actions && <div className="pt-2">{actions}</div>}
            </div>
        </Card>
    );
}
