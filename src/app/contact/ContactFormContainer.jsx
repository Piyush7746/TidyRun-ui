'use client';

import { Card } from '@/components/ui';
import { ContactForm } from '@/components/contact/ContactForm';
import { ContactSuccess } from '@/components/contact/ContactSuccess';
import { useForm } from '@/hooks/useForm';
import { useSubmitContact } from '@/hooks/useShop';
import { contactSchema } from '@/lib/validation';

const EMPTY = { name: '', email: '', phone: '', topic: 'Booking question', details: '', message: '' };

// Owns form state + submit; swaps the form for a thank-you once sent.
export function ContactFormContainer() {
    const form = useForm({ schema: contactSchema, initialValues: EMPTY });
    const submit = useSubmitContact();
    const send = (v) => submit.mutate({ ...v, phone: v.phone || null, details: v.details || null });
    const reset = () => { submit.reset(); form.reset({ ...form.values, message: '', details: '' }); };

    return (
        <Card padding="lg" className="flex-[2_1_420px]">
            {submit.data
                ? <ContactSuccess name={form.values.name} email={form.values.email} ticket={submit.data.ticket} onReset={reset} />
                : <ContactForm form={form} onSubmit={send} busy={submit.isPending} error={submit.error} />}
        </Card>
    );
}
