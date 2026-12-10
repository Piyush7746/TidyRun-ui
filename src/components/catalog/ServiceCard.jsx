import Link from 'next/link';
import { Badge, Card, Photo } from '@/components/ui';

/** Catalog card. `detailed` adds the "what's included" tags (Services page). */
export function ServiceCard({ service, detailed = false }) {
    return (
        <Link href={`/book/${service.slug}`} prefetch className="group block">
            <Card className="flex h-full flex-col overflow-hidden transition-shadow group-hover:shadow-[0_6px_20px_rgba(20,30,40,.08)]">
                <Photo src={service.image} alt="" className="h-[170px]" />
                <div className="flex flex-1 flex-col gap-2 p-[18px]">
                    <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-lg font-bold">{service.name}</h3>
                        <span className="flex-none text-sm font-semibold text-accent-dark">from ${service.fromPrice}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-mute">{service.description}</p>
                    {detailed && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                            {service.includes.map((tag) => <Badge key={tag} tone="neutral">{tag}</Badge>)}
                        </div>
                    )}
                    <span className="mt-auto pt-2 font-semibold text-accent group-hover:text-accent-dark">{detailed ? 'Configure & price →' : 'Price it →'}</span>
                </div>
            </Card>
        </Link>
    );
}
