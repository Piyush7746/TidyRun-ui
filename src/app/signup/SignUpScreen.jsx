'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { SignUpForm } from '@/components/auth/SignUpForm';
import { CheckEmailNotice } from '@/components/auth/CheckEmailNotice';
import { authCopy } from '@/components/auth/copy';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { useAuthRedirect } from '@/hooks/useAuthRedirect';
import { useGoogleSignIn } from '@/hooks/useGoogleSignIn';
import { useForm } from '@/hooks/useForm';
import { signUpSchema } from '@/lib/validation';
import { authHref } from '@/lib/routes';

const EMPTY = { fullName: '', email: '', password: '', confirmPassword: '' };

// Parent for /signup: owns state and the sign-up call, renders dumb components.
export function SignUpScreen() {
    const router = useRouter();
    const toast = useToast();
    const { signUp } = useAuth();
    const { next, inBookingFlow } = useAuthRedirect();
    const google = useGoogleSignIn(next);
    const form = useForm({ schema: signUpSchema, initialValues: EMPTY });
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [sentTo, setSentTo] = useState(null);

    const submit = async ({ fullName, email, password }) => {
        setError('');
        setBusy(true);
        const { data, error: err } = await signUp(email, password, fullName, next);
        setBusy(false);
        if (err) return setError(err.message);
        if (!data.session) return setSentTo(email); // email confirmation required
        toast(`Welcome, ${fullName.split(' ')[0]}!`);
        router.replace(next);
    };

    if (sentTo) return <CheckEmailNotice email={sentTo} signInHref={authHref('signin', next)} />;

    return (
        <AuthLayout mode="signup" next={next} onGoogle={google.start} {...authCopy('signup', inBookingFlow)}>
            <SignUpForm form={form} onSubmit={submit} busy={busy} error={error || google.error} />
        </AuthLayout>
    );
}
