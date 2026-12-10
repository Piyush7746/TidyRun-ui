import { NotificationActions } from './NotificationActions';
import { NotificationCard } from './NotificationCard';

export function NotificationList({ notifications, onOpen, onBookAgain }) {
    return (
        <div className="flex flex-col gap-2.5">
            {notifications.map((n) => (
                <NotificationCard
                    key={n.id}
                    notification={n}
                    onOpen={() => !n.read && onOpen(n)}
                    actions={<NotificationActions notification={n} onBookAgain={onBookAgain} />}
                />
            ))}
        </div>
    );
}
