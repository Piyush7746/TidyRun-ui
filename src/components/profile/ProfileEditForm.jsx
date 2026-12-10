import { Avatar, Button, ErrorNote, FormActions, PillGroup, SectionCard, TextField } from '@/components/ui';
import { PROVINCES } from '@/constants';

/** Edit name, photo URL and home region. `form` comes from useForm(profileSchema). */
export function ProfileEditForm({ form, email, onSubmit, onCancel, busy, error }) {
    const { values } = form;
    return (
        <SectionCard title="Edit profile">
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
                <div className="flex items-center gap-4">
                    <Avatar src={form.errors.avatarUrl ? null : values.avatarUrl} name={values.fullName} email={email} />
                    <span className="text-sm text-mute">Preview</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                    <TextField label="Full name" autoComplete="name" maxLength={100} {...form.field('fullName')} />
                    <TextField label="Email" value={email || ''} disabled hint="Email can't be changed here." />
                </div>
                <TextField label="Photo URL (optional)" type="url" placeholder="https://…" hint="Link to a square photo of you." {...form.field('avatarUrl')} />
                <div className="flex flex-col gap-1">
                    <PillGroup label="Home region" options={PROVINCES} value={values.homeProvince} onChange={(v) => form.setField('homeProvince', v)} />
                    <p className="text-xs text-mute">Used for merch orders and quotes before you pick a service address.</p>
                </div>
                <ErrorNote error={error} />
                <FormActions>
                    <Button variant="secondary" onClick={onCancel}>Cancel</Button>
                    <Button type="submit" busy={busy}>{busy ? 'Saving…' : 'Save changes'}</Button>
                </FormActions>
            </form>
        </SectionCard>
    );
}
