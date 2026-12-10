'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { SignInForm } from '@/components/auth/SignInForm';
import { authCopy } from '@/components/auth/copy';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { useAuthRedirect } from '@/hooks/useAuthRedirect';
import { useGoogleSignIn } from '@/hooks/useGoogleSignIn';
import { useForm } from '@/hooks/useForm';
import { signInSchema } from '@/lib/validation';
import { authHref } from '@/lib/routes';

// Parent for /login: owns state and auth calls, renders dumb components.
export function SignInScreen() {
    const router = useRouter();
    const toast = useToast();
    const { signIn } = useAuth();
    const { next, inBookingFlow, authError } = useAuthRedirect();
    const google = useGoogleSignIn(next);
    const form = useForm({ schema: signInSchema, initialValues: { email: '', password: '' } });
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState(authError ? 'That sign-in link expired. Please try again.' : '');

    // Old links used /login?mode=signup — send them to the sign-up page.
    const legacySignup = useSearchParams().get('mode') === 'signup';
    useEffect(() => {
        if (legacySignup) router.replace(authHref('signup', next));
    }, [legacySignup, next, router]);

    const submit = async ({ email, password }) => {
        setError('');
        setBusy(true);
        const { error: err } = await signIn(email, password);
        setBusy(false);
        if (err) return setError(err.message);
        toast(`Signed in as ${email}`);
        router.replace(next);
    };

    return (
        <AuthLayout mode="signin" next={next} onGoogle={google.start} {...authCopy('signin', inBookingFlow)}>
            <SignInForm form={form} onSubmit={submit} busy={busy} error={error || google.error} />
        </AuthLayout>
    );
}
