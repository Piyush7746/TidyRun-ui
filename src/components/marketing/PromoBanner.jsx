import Link from 'next/link';
import { Card } from '@/components/ui';

/** Soft-blue banner with a title, line of copy and a white link button. */
export function PromoBanner({ title, body, href, cta }) {
    return (
        <Card tone="accent" padding="md" className="flex flex-wrap items-center gap-4">
            <div className="flex min-w-[240px] flex-1 flex-col gap-1">
                <b>{title}</b>
                <span className="text-sm text-mute">{body}</span>
            </div>
            <Link href={href} className="rounded-[10px] bg-white px-4 py-2.5 font-semibold text-accent-dark">{cta}</Link>
        </Card>
    );
}
