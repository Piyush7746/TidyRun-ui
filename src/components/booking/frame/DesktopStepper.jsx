import { cx } from '@/lib/format';
import { StepIndicator } from './StepIndicator';

/** ← Back + the 5 numbered steps joined by progress lines (desktop). */
export function DesktopStepper({ steps, current, hrefFor, onBack }) {
    return (
        <div className="hidden items-center gap-2.5 md:flex">
            <button type="button" onClick={onBack} className="mr-2 text-mute hover:text-ink">← Back</button>
            {steps.map((s, i) => (
                <div key={s.key} className="flex flex-1 items-center gap-2">
                    <StepIndicator number={i + 1} label={s.label} done={i < current} reached={i <= current} href={hrefFor(s)} />
                    {i < steps.length - 1 && <span className={cx('h-0.5 flex-1 rounded', i < current ? 'bg-accent' : 'bg-line')} />}
                </div>
            ))}
        </div>
    );
}
