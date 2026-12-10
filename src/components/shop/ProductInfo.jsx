import { Eyebrow } from '@/components/ui';
import { money } from '@/lib/format';

export function ProductInfo({ product: p }) {
    return (
        <>
            <Eyebrow className="text-sm">{p.kind}</Eyebrow>
            <h1 className="font-display text-4xl font-bold tracking-[-0.02em]">{p.name}</h1>
            <span className="font-display text-2xl font-bold">{money(p.price)}</span>
            <p className="leading-relaxed text-mute">{p.description}</p>
        </>
    );
}
