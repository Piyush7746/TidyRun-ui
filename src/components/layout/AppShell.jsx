import { Suspense } from 'react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { MobileTabBar } from './MobileTabBar';
import { HeaderFallback } from './HeaderFallback';

/**
 * Header + centered page column + footer + mobile tabs.
 * The header and tab bar read the URL (usePathname), so they sit in Suspense:
 * pages can still prerender, and those two stream in at request time.
 */
export function AppShell({ children }) {
    return (
        <>
            <Suspense fallback={<HeaderFallback />}><SiteHeader /></Suspense>
            <main className="mx-auto flex w-full max-w-[1080px] flex-1 flex-col gap-5 px-4 pb-28 pt-4 md:px-7 md:pb-12 md:pt-7">
                {children}
            </main>
            <SiteFooter />
            <Suspense fallback={null}><MobileTabBar /></Suspense>
        </>
    );
}
