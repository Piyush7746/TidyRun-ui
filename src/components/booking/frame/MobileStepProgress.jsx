/** "Car · Schedule" title, "Step 3 of 5" and a progress bar (phones). */
export function MobileStepProgress({ title, stepLabel, current, total, onBack }) {
    return (
        <div className="flex flex-col gap-2.5 md:hidden">
            <div className="flex items-center gap-3">
                <button type="button" onClick={onBack} aria-label="Back" className="text-[22px] leading-none">←</button>
                <span className="flex-1 font-display text-lg font-bold">{title} · {stepLabel}</span>
            </div>
            <div className="flex justify-between text-[13px] text-mute"><span>Step {current + 1} of {total}</span><span>{stepLabel}</span></div>
            <div className="h-1 overflow-hidden rounded bg-line">
                <div className="h-full bg-accent transition-[width] duration-300" style={{ width: `${((current + 1) / total) * 100}%` }} />
            </div>
        </div>
    );
}
