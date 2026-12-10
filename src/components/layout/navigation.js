import { Home, Sparkles, ShoppingBag, CalendarCheck, User, LogIn } from 'lucide-react';

// All navigation lists in one place.
export const NAV_PUBLIC = [['/services', 'Services'], ['/plans', 'Care plans'], ['/shop', 'Shop'], ['/about', 'About'], ['/contact', 'Contact']];
export const NAV_SIGNED_IN = [['/services', 'Services'], ['/plans', 'Care plans'], ['/shop', 'Shop'], ['/bookings', 'Bookings'], ['/about', 'About'], ['/contact', 'Contact']];
export const FOOTER_LINKS = [['/services', 'Services'], ['/plans', 'Care plans'], ['/shop', 'Shop'], ['/about', 'About us'], ['/contact', 'Contact']];

export const TABS_SIGNED_IN = [['/dashboard', 'Home', Home], ['/services', 'Services', Sparkles], ['/shop', 'Shop', ShoppingBag], ['/bookings', 'Bookings', CalendarCheck], ['/profile', 'Profile', User]];
export const TABS_SIGNED_OUT = [['/', 'Home', Home], ['/services', 'Services', Sparkles], ['/shop', 'Shop', ShoppingBag], ['/login', 'Sign in', LogIn]];

/** Which top-level section a nested route belongs to (for highlighting). */
export const sectionOf = (path) => {
    if (path.startsWith('/book/') || path.startsWith('/services')) return '/services';
    if (path === '/plans') return '/plans';
    if (path.startsWith('/shop') || path.startsWith('/cart')) return '/shop';
    if (path.startsWith('/bookings')) return '/bookings';
    if (path.startsWith('/profile')) return '/profile';
    if (path.startsWith('/dashboard')) return '/dashboard';
    return path;
};
