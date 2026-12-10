import { Spinner } from '@/components/ui';
import { cx } from '@/lib/format';

/** The step's main action ("Continue", "Pay $286.35"). `cta` = { label, onClick, disabled, busy }. */
export function StepCtaButton({ cta, fullWidth }) {
    return (
        <button
            type="button"
            onClick={cta.onClick}
            disabled={cta.disabled || cta.busy}
            className={cx(
                'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold text-white transition-colors',
                fullWidth && 'w-full',
                cta.disabled ? 'bg-[#aab2bc]' : 'bg-accent hover:bg-accent-dark',
                cta.busy && 'bg-accent-dark',
            )}
        >
            {cta.busy && <Spinner />}
            {cta.label}
        </button>
    );
}
