'use client';

import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { TABS_SIGNED_IN, TABS_SIGNED_OUT, sectionOf } from './navigation';
import { TabLink } from './TabLink';

// Bottom tab bar on phones. Hidden inside the booking flow, which has its own sticky bar.
export function MobileTabBar() {
    const pathname = usePathname();
    const { user } = useAuth();
    if (pathname.startsWith('/book/')) return null;
    // Care plans live under the Services tab on phones
    const section = pathname === '/' ? '/' : sectionOf(pathname);
    const active = section === '/plans' ? '/services' : section;
    return (
        <nav aria-label="Tabs" className="no-print fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
            {(user ? TABS_SIGNED_IN : TABS_SIGNED_OUT).map(([href, label, icon]) => (
                <TabLink key={href} href={href} label={label} icon={icon} active={active === href} />
            ))}
        </nav>
    );
}
