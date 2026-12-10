'use client';

import { useRouter } from 'next/navigation';
import { ErrorNote } from '@/components/ui';
import { PlanCard } from '@/components/plans/PlanCard';
import { CurrentPlanBanner } from '@/components/plans/CurrentPlanBanner';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { useMyProfile, useSubscribeCarePlan, useCancelCarePlan } from '@/hooks/useProfile';
import { authHref } from '@/lib/routes';

// Plan catalog comes from the server; which plan the user is on is client state.
export function PlansScreen({ plans }) {
    const router = useRouter();
    const toast = useToast();
    const { user } = useAuth();
    const { data } = useMyProfile({ enabled: !!user });
    const subscribe = useSubscribeCarePlan();
    const cancel = useCancelCarePlan();
    const current = data?.myProfile?.carePlan;

    const choose = (plan) => {
        if (!user) return router.push(authHref('signup', '/plans'));
        subscribe.mutate(plan.key, { onSuccess: () => toast(`${plan.name} plan active — ${plan.discountPercent}% off detailing`) });
    };
    const cancelPlan = () => cancel.mutate(undefined, { onSuccess: () => toast('Plan cancelled') });

    return (
        <div className="flex flex-col gap-4">
            {current && <CurrentPlanBanner plan={current} since={data.myProfile.carePlanSince} onCancel={cancelPlan} cancelling={cancel.isPending} />}
            <ErrorNote error={subscribe.error || cancel.error} />
            <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-4">
                {plans.map((p) => (
                    <PlanCard key={p.key} plan={p} isCurrent={current?.key === p.key} hasPlan={!!current} busy={subscribe.isPending} onChoose={() => choose(p)} />
                ))}
            </div>
            <p className="text-xs text-mute">Demo billing: choosing a plan doesn&apos;t charge a card yet.</p>
        </div>
    );
}
