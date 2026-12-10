import Link from 'next/link';
import { cx } from '@/lib/format';

/** Numbered circle + label. Completed steps show ✓ and link back. */
export function StepIndicator({ number, label, done, reached, href }) {
    const body = (
        <span className="flex items-center gap-2">
            <span className={cx('flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full text-[13px] font-bold', reached ? 'bg-accent text-white' : 'bg-line text-mute')}>
                {done ? '✓' : number}
            </span>
            <span className={cx('text-sm font-semibold', reached ? 'text-ink' : 'text-faint')}>{label}</span>
        </span>
    );
    return done ? <Link href={href}>{body}</Link> : body;
}
