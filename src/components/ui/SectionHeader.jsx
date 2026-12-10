import Link from 'next/link';
import { H2 } from './Typography';

/** Section heading with an optional "See all →" link on the right. */
export function SectionHeader({ title, linkHref, linkLabel }) {
    return (
        <div className="flex items-baseline justify-between gap-3">
            <H2 className="text-xl md:text-2xl">{title}</H2>
            {linkHref && <Link href={linkHref} className="text-sm font-semibold text-accent">{linkLabel} →</Link>}
        </div>
    );
}
