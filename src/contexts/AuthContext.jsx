'use client';

import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { createClient } from '@/lib/supabase/client';

const AuthContext = createContext(null);

const callbackUrl = (next) => {
    const url = new URL('/auth/callback', window.location.origin);
    if (next) url.searchParams.set('next', next);
    return url.toString();
};

export function AuthProvider({ children }) {
    const supabase = useMemo(() => createClient(), []);
    const queryClient = useQueryClient();
    const [user, setUser] = useState(null);
    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true);
    const userIdRef = useRef(null);

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => {
            setSession(data.session ?? null);
            setUser(data.session?.user ?? null);
            userIdRef.current = data.session?.user?.id ?? null;
            setLoading(false);
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange((event, next) => {
            const nextId = next?.user?.id ?? null;
            // Never show one user's cached data to the next user
            if (event === 'SIGNED_OUT' || (userIdRef.current && nextId && nextId !== userIdRef.current)) {
                queryClient.clear();
            }
            userIdRef.current = nextId;
            setSession(next ?? null);
            setUser(next?.user ?? null);
            setLoading(false);
        });
        return () => subscription.unsubscribe();
    }, [supabase, queryClient]);

    const value = {
        user,
        session,
        loading,
        signIn: (email, password) => supabase.auth.signInWithPassword({ email, password }),
        signUp: (email, password, fullName, next) => supabase.auth.signUp({
            email,
            password,
            options: {
                data: fullName ? { full_name: fullName } : undefined,
                emailRedirectTo: callbackUrl(next),
            },
        }),
        signInWithGoogle: (next) => supabase.auth.signInWithOAuth({
            provider: 'google',
            options: { redirectTo: callbackUrl(next) },
        }),
        signOut: () => supabase.auth.signOut(),
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
    return ctx;
}
