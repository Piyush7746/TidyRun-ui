import Link from 'next/link';

/** Settings-style row: label on the left, value + chevron on the right. Plain row without `href`. */
export function LinkRow({ href, label, value }) {
    const body = (
        <>
            <span className="font-semibold">{label}</span>
            <span className="flex items-center gap-2 text-sm text-mute">
                {value}
                {href && <span className="text-lg" aria-hidden="true">›</span>}
            </span>
        </>
    );
    if (!href) return <div className="flex items-center justify-between gap-3 py-3">{body}</div>;
    return <Link href={href} className="flex items-center justify-between gap-3 py-3">{body}</Link>;
}
