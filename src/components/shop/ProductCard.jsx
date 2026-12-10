import Link from 'next/link';
import { Card, ColorDot, Eyebrow, Photo } from '@/components/ui';

export function ProductCard({ product: p }) {
    return (
        <Link href={`/shop/${p.id}`} prefetch className="group">
            <Card className="flex h-full flex-col overflow-hidden transition-shadow group-hover:shadow-[0_6px_20px_rgba(20,30,40,.08)]">
                <Photo src={p.image} alt={p.name} label={`product photo — ${p.name.toLowerCase()}`} className="aspect-square" sizes="(max-width: 768px) 50vw, 260px" />
                <div className="flex flex-col gap-1 p-3.5">
                    <Eyebrow>{p.kind}</Eyebrow>
                    <b>{p.name}</b>
                    <div className="flex items-center justify-between">
                        <span className="font-semibold">${p.price}</span>
                        <span className="flex gap-1">{p.colors.map((c) => <ColorDot key={c.name} name={c.name} hex={c.hex} />)}</span>
                    </div>
                </div>
            </Card>
        </Link>
    );
}
