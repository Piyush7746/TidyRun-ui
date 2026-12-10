'use client';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { gqlRequest } from '@/lib/graphql/client';
import { queryKeys } from '@/lib/react-query/queryKeys';
import { QUOTE, AVAILABILITY } from '@/graphql/catalog';
import { ORDER_QUOTE } from '@/graphql/shop';
import { useDebouncedValue } from './useDebouncedValue';

/**
 * Live price from the API as the configurator changes. Debounced, and keeps the previous
 * price on screen while the next one loads so the total never flashes empty.
 */
export function useQuote(input, { enabled = true } = {}) {
    const debounced = useDebouncedValue(input, 150);
    return useQuery({
        queryKey: queryKeys.catalog.quote(debounced),
        queryFn: () => gqlRequest(QUOTE, { input: debounced }).then((d) => d.quote),
        placeholderData: keepPreviousData,
        enabled: enabled && !!debounced?.category,
        staleTime: 5 * 60 * 1000,
    });
}

export function useAvailability() {
    return useQuery({
        queryKey: queryKeys.catalog.availability(),
        queryFn: () => gqlRequest(AVAILABILITY, { days: 14 }).then((d) => d.availability),
        staleTime: 30 * 1000,
        refetchOnWindowFocus: true,
    });
}

export function useOrderQuote(input) {
    return useQuery({
        queryKey: queryKeys.catalog.orderQuote(input),
        queryFn: () => gqlRequest(ORDER_QUOTE, { input }).then((d) => d.orderQuote),
        placeholderData: keepPreviousData,
        enabled: input.items.length > 0,
    });
}
