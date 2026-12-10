import { Button } from '@/components/ui';
import { AuthCard } from './AuthCard';

/** Shown after sign-up when Supabase requires email confirmation. */
export function CheckEmailNotice({ email, signInHref }) {
    return (
        <AuthCard title="Check your email">
            <p className="text-mute">
                We sent a confirmation link to <b className="text-ink">{email}</b>. Open it to finish creating your account — you&apos;ll come right back here.
            </p>
            <Button variant="secondary" href={signInHref}>Back to sign in</Button>
        </AuthCard>
    );
}
