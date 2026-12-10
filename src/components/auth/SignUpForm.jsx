import { Button, ErrorNote, TextField } from '@/components/ui';

/** Name, email, password + confirm. `form` comes from useForm(signUpSchema). */
export function SignUpForm({ form, onSubmit, busy, error }) {
    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-3" noValidate>
            <TextField label="Full name" autoComplete="name" {...form.field('fullName')} />
            <TextField label="Email" type="email" autoComplete="email" {...form.field('email')} />
            <TextField label="Password" type="password" autoComplete="new-password" hint="At least 8 characters, with a letter and a number." {...form.field('password')} />
            <TextField label="Confirm password" type="password" autoComplete="new-password" {...form.field('confirmPassword')} />
            <ErrorNote error={error} />
            <Button type="submit" size="lg" busy={busy}>{busy ? 'Creating account…' : 'Create account'}</Button>
        </form>
    );
}
