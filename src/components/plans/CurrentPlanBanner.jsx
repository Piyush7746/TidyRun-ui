import { Button, Card } from '@/components/ui';
import { renewsOn } from '@/lib/format';

export function CurrentPlanBanner({ plan, since, onCancel, cancelling }) {
    return (
        <Card tone="success" padding="sm" className="flex flex-wrap items-center gap-3">
            <span className="flex-1 font-semibold text-success">
                You&apos;re on {plan.name} · ${plan.monthlyPrice}/month · renews {renewsOn(since)}
            </span>
            <Button variant="danger" size="sm" busy={cancelling} onClick={onCancel}>Cancel plan</Button>
        </Card>
    );
}
