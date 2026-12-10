import { Pill, SectionCard } from '@/components/ui';

/** Add-on chips. Ones the package already includes show green and can't be toggled. */
export function AddOnPicker({ title, addOns, selected, included, onToggle, onIncludedClick }) {
    return (
        <SectionCard title={title}>
            <div className="flex flex-wrap gap-2">
                {addOns.map((a) => {
                    const inc = included.includes(a.key);
                    return (
                        <Pill key={a.key} included={inc} selected={!!selected?.[a.key]} sub={inc ? '· included' : `+$${a.price}`} onClick={() => (inc ? onIncludedClick() : onToggle(a.key))}>
                            {a.label}
                        </Pill>
                    );
                })}
            </div>
        </SectionCard>
    );
}
