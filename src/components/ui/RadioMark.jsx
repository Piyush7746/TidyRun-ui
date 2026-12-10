import { cx } from '@/lib/format';

/** The round radio indicator drawn inside OptionCard. */
export function RadioMark({ checked }) {
    return (
        <span className={cx('mt-0.5 flex h-[18px] w-[18px] flex-none items-center justify-center rounded-full border-2', checked ? 'border-accent' : 'border-[#b8bfc7]')}>
            {checked && <span className="h-2 w-2 rounded-full bg-accent" />}
        </span>
    );
}
