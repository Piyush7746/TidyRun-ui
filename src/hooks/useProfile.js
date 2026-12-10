'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { gqlRequest } from '@/lib/graphql/client';
import { queryKeys } from '@/lib/react-query/queryKeys';
import { MY_PROFILE, UPDATE_PROFILE, SUBSCRIBE_CARE_PLAN, CANCEL_CARE_PLAN } from '@/graphql/profile';

export function useMyProfile({ enabled = true } = {}) {
    return useQuery({
        queryKey: queryKeys.profile.me(),
        queryFn: () => gqlRequest(MY_PROFILE),
        enabled,
    });
}

// Profile changes can change prices (home province tax, care-plan discount).
function useProfileMutation(mutationFn) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.profile.all });
            queryClient.invalidateQueries({ queryKey: ['catalog'] });
        },
    });
}

export const useUpdateProfile = () =>
    useProfileMutation((input) => gqlRequest(UPDATE_PROFILE, { input }).then((d) => d.updateProfile));

export const useSubscribeCarePlan = () =>
    useProfileMutation((key) => gqlRequest(SUBSCRIBE_CARE_PLAN, { key }).then((d) => d.subscribeCarePlan));

export const useCancelCarePlan = () =>
    useProfileMutation(() => gqlRequest(CANCEL_CARE_PLAN).then((d) => d.cancelCarePlan));
