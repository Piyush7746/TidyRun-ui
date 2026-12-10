import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';
import { PROTECTED_PATHS } from '@/constants';

// Refreshes the Supabase auth session cookie on every matched request.
export async function updateSession(request) {
    let response = NextResponse.next({ request });

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return response;

    const supabase = createServerClient(url, key, {
        cookies: {
            getAll() {
                return request.cookies.getAll();
            },
            setAll(cookiesToSet) {
                cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
                response = NextResponse.next({ request });
                cookiesToSet.forEach(({ name, value, options }) =>
                    response.cookies.set(name, value, options)
                );
            },
        },
    });

    const { data: { user } } = await supabase.auth.getUser();
    const { pathname, search } = request.nextUrl;

    // Optimistic redirect for protected routes (the API still enforces auth on every call)
    if (!user && PROTECTED_PATHS.some((re) => re.test(pathname))) {
        // Booking visitors are usually new, so they land on sign-up instead of sign-in
        const loginUrl = request.nextUrl.clone();
        loginUrl.pathname = pathname.startsWith('/book/') ? '/signup' : '/login';
        loginUrl.search = '';
        loginUrl.searchParams.set('next', pathname + search);
        return NextResponse.redirect(loginUrl);
    }

    // Signed-in visitors get their dashboard instead of the marketing landing page
    if (user && pathname === '/') {
        const home = request.nextUrl.clone();
        home.pathname = '/dashboard';
        return NextResponse.redirect(home);
    }

    return response;
}
