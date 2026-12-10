import Link from 'next/link';
import { Photo, Stepper } from '@/components/ui';
import { money } from '@/lib/format';

export function CartLineItem({ item, product: p, onQtyChange, onRemove }) {
    return (
        <div className="flex items-center gap-4 py-4">
            <Photo src={p.image} alt="" label={p.name} className="h-16 w-16 flex-none rounded-xl" sizes="64px" />
            <div className="flex min-w-0 flex-1 flex-col">
                <Link href={`/shop/${p.id}`} className="font-semibold">{p.name}</Link>
                <span className="text-sm text-mute">{item.color}{p.sizes.length > 1 ? ` · ${item.size}` : ''}</span>
                <button type="button" onClick={onRemove} className="self-start text-sm text-danger">Remove</button>
            </div>
            <Stepper label={`${p.name} quantity`} value={item.qty} min={1} max={10} onChange={onQtyChange} />
            <span className="w-20 text-right font-semibold tabular-nums">{money(p.price * item.qty)}</span>
        </div>
    );
}
