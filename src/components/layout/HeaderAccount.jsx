import Link from 'next/link';
import { Avatar } from '@/components/ui';
import { IconCountLink } from './IconCountLink';

/** Signed-in right side of the desktop header: Inbox + avatar. */
export function HeaderAccount({ unread, name, email, avatarUrl }) {
    return (
        <div className="flex items-center gap-3.5">
            <IconCountLink href="/inbox" label="Inbox" count={unread} tone="alert" />
            <Link href="/profile" aria-label="Profile"><Avatar size="sm" src={avatarUrl} name={name} email={email} /></Link>
        </div>
    );
}
