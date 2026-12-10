import { PageHeader } from '@/components/ui';
import { ContactInfoCard } from '@/components/contact/ContactInfoCard';
import { CONTACT_INFO } from '@/constants';
import { ContactFormContainer } from './ContactFormContainer';

export const metadata = { title: 'Contact us' };

export default function ContactPage() {
    return (
        <div className="flex flex-col gap-5">
            <PageHeader title="Contact us" subtitle="Questions, estimates or fleet work — we usually reply within one business day." />
            <div className="flex flex-wrap items-start gap-5">
                <ContactFormContainer />
                <ContactInfoCard items={CONTACT_INFO} />
            </div>
        </div>
    );
}
