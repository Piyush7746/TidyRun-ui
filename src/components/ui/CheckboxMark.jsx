import { Check } from 'lucide-react';
import { cx } from '@/lib/format';

/** The square checkbox indicator (CheckRow, Checkbox). */
export function CheckboxMark({ checked }) {
    return (
        <span className={cx('mt-0.5 flex h-[18px] w-[18px] flex-none items-center justify-center rounded-[5px] border-2', checked ? 'border-accent bg-accent text-white' : 'border-[#b8bfc7] bg-white')}>
            {checked && <Check className="h-3 w-3" strokeWidth={3} />}
        </span>
    );
}
