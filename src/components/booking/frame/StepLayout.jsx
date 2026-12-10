import { QuoteSidebar } from './QuoteSidebar';
import { MobileCtaBar } from './MobileCtaBar';

/**
 * Two-column booking step: content left, sticky quote + CTA right (desktop);
 * fixed total + CTA bar at the bottom (mobile).
 */
export function StepLayout({ quote, cta, asideExtra, children }) {
    return (
        <div className="flex flex-wrap items-start gap-5">
            <div className="flex min-w-0 flex-[2_1_440px] flex-col gap-5">{children}</div>
            <QuoteSidebar quote={quote} cta={cta} extra={asideExtra} />
            <MobileCtaBar quote={quote} cta={cta} />
        </div>
    );
}
