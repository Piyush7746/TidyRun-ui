'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { gqlRequest } from '@/lib/graphql/client';
import { queryKeys } from '@/lib/react-query/queryKeys';
import { MY_PROFILE, UPDATE_PROFILE } from '@/graphql/profile';

export function useMyProfile() {
    return useQuery({
        queryKey: queryKeys.profile.me(),
        queryFn: () => gqlRequest(MY_PROFILE),
    });
}

export function useUpdateProfile() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (input) => gqlRequest(UPDATE_PROFILE, { input }),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.profile.all }),
    });
}
