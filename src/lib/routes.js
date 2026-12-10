// Small route helpers shared by pages, the proxy and components.

/** Only allow same-site relative redirects (blocks //evil.com and absolute URLs). */
export const safeNext = (next, fallback = '/dashboard') =>
    (next && next.startsWith('/') && !next.startsWith('//') ? next : fallback);

/** '/login' or '/signup', carrying where to go afterwards. */
export const authHref = (mode, next) => {
    const path = mode === 'signup' ? '/signup' : '/login';
    return next ? `${path}?next=${encodeURIComponent(next)}` : path;
};
