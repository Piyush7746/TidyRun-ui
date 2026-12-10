import { PillGroup } from '@/components/ui';

const PER_SERVICE = ['default', '30', '60', '90', 'never'];

const label = (value, defaultDays) => {
    if (value === 'default') return `Default (${defaultDays ? `${defaultDays}d` : 'off'})`;
    return value === 'never' ? 'Never' : `${value} days`;
};

/** One service's reminder override. */
export function ServiceReminderRow({ row, defaultDays, onChange }) {
    return (
        <div className="flex flex-col gap-2 border-t border-line pt-4 first:border-0 first:pt-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
                <b>{row.serviceName}</b>
                <span className="text-sm text-mute">{row.nextText}</span>
            </div>
            <PillGroup options={PER_SERVICE.map((v) => ({ value: v, label: label(v, defaultDays) }))} value={row.setting} onChange={onChange} />
        </div>
    );
}
