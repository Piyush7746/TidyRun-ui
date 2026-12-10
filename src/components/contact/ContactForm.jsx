import { Button, ErrorNote, PillGroup, TextField } from '@/components/ui';
import { CONTACT_TOPICS } from '@/constants';

/** Topic, name/email/phone, optional estimate details, message. `form` from useForm(contactSchema). */
export function ContactForm({ form, onSubmit, busy, error }) {
    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
            <PillGroup label="Topic" options={CONTACT_TOPICS} value={form.values.topic} onChange={(t) => form.setField('topic', t)} />
            <div className="flex flex-wrap gap-3">
                <TextField label="Name" className="flex-[1_1_200px]" placeholder="Sam Ryan" autoComplete="name" maxLength={100} {...form.field('name')} />
                <TextField label="Email" className="flex-[1_1_200px]" type="email" placeholder="you@email.com" autoComplete="email" maxLength={254} {...form.field('email')} />
                <TextField label="Phone (optional)" className="flex-[1_1_200px]" type="tel" placeholder="(709) 555-0123" autoComplete="tel" maxLength={20} {...form.field('phone')} />
            </div>
            {form.values.topic === 'Request an estimate' && (
                <TextField multiline label="What needs doing?" hint="Property size, vehicle, or what you need hauled away." {...form.field('details')} />
            )}
            <TextField multiline label="Message" placeholder="How can we help?" {...form.field('message')} />
            <ErrorNote error={error} />
            <div><Button type="submit" busy={busy}>{busy ? 'Sending…' : 'Send message'}</Button></div>
        </form>
    );
}
