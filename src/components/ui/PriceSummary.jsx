import { money, cx } from '@/lib/format';

/** One "label ........ $12.00" line. Negative amounts (discounts) are green. */
export function PriceRow({ label, amount, display }) {
    return (
        <div className="flex justify-between gap-4">
            <span className="text-mute">{label}</span>
            <span className={cx('tabular-nums', amount < 0 && 'text-success')}>{display ?? money(amount)}</span>
        </div>
    );
}

export function PriceTotal({ total }) {
    return (
        <div className="mt-1 flex items-baseline justify-between border-t border-line pt-3">
            <span className="font-bold">Total (CAD)</span>
            <span className="font-display text-2xl font-bold tabular-nums">{money(total)}</span>
        </div>
    );
}

/** Itemized lines → subtotal → (shipping) → tax → total. Used by quotes, invoices, cart and orders. */
export function PriceSummary({ lines = [], subtotal, tax, total, taxLabel, shipping, className, loading }) {
    return (
        <div className={cx('flex flex-col gap-2 text-[15px]', loading && 'opacity-60 transition-opacity', className)} aria-busy={loading || undefined}>
            {lines.map((l, i) => <PriceRow key={`${l.label}-${i}`} label={l.label} amount={l.amount} />)}
            {lines.length > 0 && <hr className="my-1 border-line" />}
            <PriceRow label="Subtotal" amount={subtotal} />
            {shipping !== undefined && <PriceRow label="Shipping" amount={shipping} display={shipping ? undefined : 'Free'} />}
            <PriceRow label={taxLabel} amount={tax} />
            <PriceTotal total={total} />
        </div>
    );
}
