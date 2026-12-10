import Link from 'next/link';
import { Card, Thumbnail } from '@/components/ui';

export function ServiceShortcutCard({ service: s }) {
    return (
        <Card as={Link} href={`/book/${s.slug}`} hoverable className="flex items-center gap-3 p-3">
            <Thumbnail src={s.image} size="sm" />
            <div className="flex flex-1 flex-col">
                <b className="text-[15px]">{s.name}</b>
                <span className="text-sm text-mute">from ${s.fromPrice}</span>
            </div>
            <span className="text-xl text-mute" aria-hidden="true">›</span>
        </Card>
    );
}
