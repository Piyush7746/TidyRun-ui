import { Badge, Button, Card, CheckList } from '@/components/ui';
import { cx } from '@/lib/format';

const ctaLabel = (plan, isCurrent, hasPlan) => (isCurrent ? 'Current plan ✓' : hasPlan ? `Switch to ${plan.name}` : `Choose ${plan.name}`);

/** One membership tier. */
export function PlanCard({ plan, isCurrent, hasPlan, onChoose, busy }) {
    return (
        <Card padding="md" className={cx('flex flex-col gap-3', isCurrent ? 'border-success' : plan.popular && 'border-accent')}>
            <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                {plan.popular && <Badge>Most popular</Badge>}
            </div>
            <div><span className="font-display text-3xl font-bold">${plan.monthlyPrice}</span><span className="text-mute">/month</span></div>
            <p className="text-sm text-mute">{plan.tagline}</p>
            <CheckList items={plan.perks} className="flex-1" />
            <Button variant={isCurrent ? 'success' : plan.popular ? 'primary' : 'secondary'} disabled={isCurrent || busy} onClick={onChoose}>
                {ctaLabel(plan, isCurrent, hasPlan)}
            </Button>
        </Card>
    );
}
