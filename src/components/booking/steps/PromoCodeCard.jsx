import { Button, Input, SectionCard } from '@/components/ui';
import { cx } from '@/lib/format';

/** Promo input + Apply + result message. Props come from usePromoCode(). */
export function PromoCodeCard({ code, setCode, apply, checking, message }) {
    return (
        <SectionCard title="Promo code">
            <div className="flex gap-2">
                <Input value={code} onChange={(e) => setCode(e.target.value)} placeholder="WELCOME10" maxLength={20} aria-label="Promo code" className="max-w-xs uppercase" onKeyDown={(e) => e.key === 'Enter' && apply()} />
                <Button variant="secondary" onClick={apply} disabled={checking}>Apply</Button>
            </div>
            {message && <p className={cx('text-sm font-semibold', message.ok ? 'text-success' : 'text-danger')}>{message.text}</p>}
        </SectionCard>
    );
}
