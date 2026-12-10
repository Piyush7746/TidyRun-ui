'use client';

import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { useUnreadCount } from '@/hooks/useReminders';
import { useMyProfile } from '@/hooks/useProfile';
import { NAV_PUBLIC, NAV_SIGNED_IN, sectionOf } from './navigation';
import { DesktopHeader } from './DesktopHeader';
import { MobileHeader } from './MobileHeader';

// Parent: gathers auth/cart/inbox state once and hands it to the desktop + mobile headers.
export function SiteHeader() {
    const pathname = usePathname();
    const { user, loading } = useAuth();
    const { count: cartCount } = useCart();
    const signedIn = !!user;
    const { data: unread = 0 } = useUnreadCount({ enabled: signedIn });
    const { data: profileData } = useMyProfile({ enabled: signedIn });
    const profile = profileData?.myProfile;
    const shared = { signedIn, loading, cartCount, unread };

    return (
        <header className="no-print sticky top-0 z-30 border-b border-line bg-white">
            <DesktopHeader
                {...shared}
                links={signedIn ? NAV_SIGNED_IN : NAV_PUBLIC}
                active={sectionOf(pathname)}
                account={{ name: profile?.fullName, email: user?.email, avatarUrl: profile?.avatarUrl }}
            />
            <MobileHeader {...shared} />
        </header>
    );
}
