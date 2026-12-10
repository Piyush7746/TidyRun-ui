import { cx } from '@/lib/format';

export const inputClass = (invalid, className) => cx(
    'w-full rounded-[10px] border bg-white px-3 py-2.5 text-[15px] placeholder:text-faint',
    invalid ? 'border-danger' : 'border-line-strong',
    className,
);
