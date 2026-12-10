import { Button, ErrorNote, TextField } from '@/components/ui';

/** Email + password form. `form` comes from useForm(signInSchema). */
export function SignInForm({ form, onSubmit, busy, error }) {
    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-3" noValidate>
            <TextField label="Email" type="email" autoComplete="email" {...form.field('email')} />
            <TextField label="Password" type="password" autoComplete="current-password" {...form.field('password')} />
            <ErrorNote error={error} />
            <Button type="submit" size="lg" busy={busy}>{busy ? 'Signing in…' : 'Sign in'}</Button>
        </form>
    );
}
