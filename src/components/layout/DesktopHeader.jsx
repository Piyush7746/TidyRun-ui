import { Logo } from './Logo';
import { NavLinks } from './NavLinks';
import { IconCountLink } from './IconCountLink';
import { HeaderAccount } from './HeaderAccount';
import { HeaderGuestActions } from './HeaderGuestActions';

export function DesktopHeader({ signedIn, loading, links, active, cartCount, unread, account }) {
    return (
        <div className="mx-auto hidden max-w-[1180px] items-center gap-7 px-7 py-3.5 md:flex">
            <Logo href={signedIn ? '/dashboard' : '/'} />
            <NavLinks links={links} active={active} />
            <span className="flex-1" />
            <IconCountLink href="/cart" label="Cart" count={cartCount} />
            {!loading && (signedIn ? <HeaderAccount unread={unread} {...account} /> : <HeaderGuestActions />)}
        </div>
    );
}
