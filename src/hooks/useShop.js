'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { gqlRequest } from '@/lib/graphql/client';
import { queryKeys } from '@/lib/react-query/queryKeys';
import { PLACE_ORDER, ORDER, SUBMIT_CONTACT } from '@/graphql/shop';

export function usePlaceOrder() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (input) => gqlRequest(PLACE_ORDER, { input }).then((d) => d.placeOrder),
        onSuccess: (order) => {
            queryClient.setQueryData(queryKeys.orders.detail(order.id), order);
            queryClient.invalidateQueries({ queryKey: queryKeys.notifications.all });
        },
    });
}

export const useOrder = (id) => useQuery({
    queryKey: queryKeys.orders.detail(id),
    queryFn: () => gqlRequest(ORDER, { id }).then((d) => d.order),
    enabled: !!id,
});

export const useSubmitContact = () => useMutation({
    mutationFn: (input) => gqlRequest(SUBMIT_CONTACT, { input }).then((d) => d.submitContact),
});
