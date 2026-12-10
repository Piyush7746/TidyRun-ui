'use client';

import { useRouter } from 'next/navigation';
import { StepLayout } from '@/components/booking/frame/StepLayout';
import { ServiceIntroCard } from '@/components/booking/steps/ServiceIntroCard';
import { useService } from '@/components/booking/ServiceContext';
import { useBookingQuote } from '@/components/booking/useBookingQuote';
import { CONFIGURATORS } from '@/components/booking/configurators';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { authHref } from '@/lib/routes';

// Step 1: configure the service with a live, server-priced quote.
export default function ConfigureStep() {
    const service = useService();
    const router = useRouter();
    const toast = useToast();
    const { user } = useAuth();
    const quote = useBookingQuote();
    const Configurator = CONFIGURATORS[service.key];
    const empty = quote.data && quote.data.subtotal <= 0;

    const next = () => {
        if (empty) return toast(service.key === 'car' ? 'Choose an interior or exterior service' : 'Select at least one area or room');
        const target = `/book/${service.slug}/location`;
        router.push(user ? target : authHref('signup', target));
    };

    return (
        <StepLayout quote={quote} cta={{ label: user ? 'Continue' : 'Continue to book', onClick: next, disabled: !quote.data || empty }}>
            <ServiceIntroCard service={service} />
            <Configurator />
        </StepLayout>
    );
}
