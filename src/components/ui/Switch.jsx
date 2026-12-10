import { cx } from '@/lib/format';

/** On/off switch row with label and description. */
export function Switch({ checked, onChange, label, description }) {
    return (
        <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="flex w-full items-center gap-3 py-3 text-left">
            <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-semibold">{label}</span>
                {description && <span className="truncate text-sm text-mute">{description}</span>}
            </span>
            <span className={cx('relative h-[26px] w-[45px] flex-none rounded-full transition-colors', checked ? 'bg-accent' : 'bg-[#c5cad1]')}>
                <span className={cx('absolute top-[3px] h-5 w-5 rounded-full bg-white shadow transition-all', checked ? 'left-[22px]' : 'left-[3px]')} />
            </span>
        </button>
    );
}
