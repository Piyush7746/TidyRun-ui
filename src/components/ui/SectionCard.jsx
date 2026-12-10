import { cx } from '@/lib/format';
import { Card } from './Card';

/** Card with an optional bold title and a muted note on the right — the standard form/step section. */
export function SectionCard({ title, note, action, className, children }) {
    return (
        <Card padding="md" className={cx('flex flex-col gap-3', className)}>
            {(title || note || action) && (
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                    {title && <h3 className="text-base font-bold">{title}</h3>}
                    {note && <span className="text-sm text-mute">{note}</span>}
                    {action}
                </div>
            )}
            {children}
        </Card>
    );
}
