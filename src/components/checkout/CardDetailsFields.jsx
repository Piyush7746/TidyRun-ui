import { TextField } from '@/components/ui';

/** Name / number / expiry / CVC inputs. `form` comes from useForm(cardSchema). */
export function CardDetailsFields({ form }) {
    return (
        <div className="flex flex-col gap-3 pt-1">
            <div className="flex flex-wrap gap-3">
                <TextField label="Name on card" className="flex-[1_1_300px]" autoComplete="cc-name" maxLength={100} {...form.field('name')} />
                <TextField label="Card number" className="flex-[1_1_300px]" inputMode="numeric" autoComplete="cc-number" maxLength={23} {...form.field('number')} />
                <TextField label="Expiry (MM / YY)" className="flex-[1_1_120px]" inputMode="numeric" autoComplete="cc-exp" maxLength={9} placeholder="08 / 28" {...form.field('exp')} />
                <TextField label="CVC" className="flex-[1_1_100px]" inputMode="numeric" autoComplete="cc-csc" maxLength={4} {...form.field('cvc')} />
            </div>
            <p className="text-xs text-mute">Demo mode · Stripe test card prefilled · no real charge. Only the last 4 digits are sent.</p>
        </div>
    );
}
