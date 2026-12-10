import Link from 'next/link';
import { Logo } from './Logo';
import { IconCountLink } from './IconCountLink';

export function MobileHeader({ signedIn, loading, cartCount, unread }) {
    return (
        <div className="flex min-h-14 items-center gap-3 px-4 py-3 md:hidden">
            <div className="flex-1"><Logo href={signedIn ? '/dashboard' : '/'} /></div>
            {cartCount > 0 && <IconCountLink compact href="/cart" label="Cart" count={cartCount} />}
            {signedIn
                ? <IconCountLink compact href="/inbox" label="Inbox" count={unread} tone="alert" />
                : !loading && <Link href="/login" className="text-sm font-semibold">Sign in</Link>}
        </div>
    );
}
