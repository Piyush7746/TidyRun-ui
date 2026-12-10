'use client';

import { usePathname, useRouter } from 'next/navigation';
import { BOOKING_STEPS } from '@/constants';
import { useService } from '../ServiceContext';
import { DesktopStepper } from './DesktopStepper';
import { MobileStepProgress } from './MobileStepProgress';

export const stepIndexFor = (pathname, slug) => {
    const rest = pathname.replace(`/book/${slug}`, '');
    const i = BOOKING_STEPS.findIndex((s) => s.path === rest);
    return i < 0 ? 0 : i;
};

// Parent: works out the current step and renders the desktop + mobile progress around every step.
export function BookingFrame({ children }) {
    const service = useService();
    const pathname = usePathname();
    const router = useRouter();
    const current = stepIndexFor(pathname, service.slug);
    const hrefFor = (step) => `/book/${service.slug}${step.path}`;
    const back = () => router.push(current === 0 ? '/services' : hrefFor(BOOKING_STEPS[current - 1]));

    return (
        <div className="flex flex-col gap-5">
            <DesktopStepper steps={BOOKING_STEPS} current={current} hrefFor={hrefFor} onBack={back} />
            <MobileStepProgress title={service.short} stepLabel={BOOKING_STEPS[current].label} current={current} total={BOOKING_STEPS.length} onBack={back} />
            {children}
        </div>
    );
}
