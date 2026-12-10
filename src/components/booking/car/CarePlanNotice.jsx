import Link from 'next/link';
import { cx } from '@/lib/format';

/** Member discount applied, or a nudge towards care plans. */
export function CarePlanNotice({ plan }) {
    return (
        <div className={cx('rounded-2xl p-4 text-sm', plan ? 'bg-success-soft text-success' : 'bg-accent-soft text-accent-dark')}>
            {plan
                ? <b>{plan.name} member — {plan.discountPercent}% off applied to this detail.</b>
                : <span><b>Detail every month?</b> Care plans save up to 25%. <Link href="/plans" className="font-semibold underline">See plans →</Link></span>}
        </div>
    );
}
