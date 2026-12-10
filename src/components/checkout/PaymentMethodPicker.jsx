import { OptionCard, OptionGrid } from '@/components/ui';

const DEFAULT_COPY = { CARD: 'Visa, Mastercard, Amex', PAYPAL: 'Pay with your PayPal account' };

/** Credit card | PayPal choice (booking payment step and cart). `descriptions` overrides the sub-text. */
export function PaymentMethodPicker({ value, onChange, descriptions = DEFAULT_COPY }) {
    return (
        <OptionGrid label="Payment method">
            <OptionCard selected={value === 'CARD'} onSelect={() => onChange('CARD')} title="Credit card" description={descriptions.CARD} />
            <OptionCard selected={value === 'PAYPAL'} onSelect={() => onChange('PAYPAL')} title="PayPal" description={descriptions.PAYPAL} />
        </OptionGrid>
    );
}
