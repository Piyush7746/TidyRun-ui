import { Check } from 'lucide-react';
import { cx } from '@/lib/format';

/** Bulleted list with green check marks (plan perks, what's included). */
export function CheckList({ items, size = 'md', columns = 1, className }) {
    return (
        <ul className={cx('flex flex-col gap-1.5', size === 'sm' ? 'text-[13px] text-mute' : 'text-sm', columns === 2 && 'grid sm:grid-cols-2', className)}>
            {items.map((item) => (
                <li key={item} className="flex gap-2">
                    <Check className={cx('mt-0.5 flex-none text-success', size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4')} aria-hidden="true" />
                    {item}
                </li>
            ))}
        </ul>
    );
}
