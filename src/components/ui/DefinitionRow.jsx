import Link from 'next/link';

/** "LABEL   value   Edit" row used in the booking review list. */
export function DefinitionRow({ label, value, editHref }) {
    return (
        <div className="flex items-start gap-3 py-3">
            <dt className="w-20 flex-none text-sm font-semibold uppercase tracking-wide text-mute">{label}</dt>
            <dd className="flex-1">{value}</dd>
            {editHref && <Link href={editHref} className="text-sm font-semibold text-accent">Edit</Link>}
        </div>
    );
}
