import { SectionCard } from '@/components/ui';
import { PaymentMethodPicker } from '@/components/checkout/PaymentMethodPicker';
import { CardDetailsFields } from '@/components/checkout/CardDetailsFields';

export function PaymentCard({ method, onMethodChange, cardForm }) {
    return (
        <SectionCard title="Payment">
            <PaymentMethodPicker value={method} onChange={onMethodChange} />
            {method === 'CARD'
                ? <CardDetailsFields form={cardForm} />
                : <p className="text-sm text-mute">You&apos;ll confirm in a PayPal window, then return here automatically. (Demo mode — no real charge.)</p>}
        </SectionCard>
    );
}
