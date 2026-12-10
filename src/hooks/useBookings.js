'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { gqlRequest } from '@/lib/graphql/client';
import { queryKeys } from '@/lib/react-query/queryKeys';
import { MY_BOOKINGS, BOOKING, REBOOK_DUE, CREATE_BOOKING, CANCEL_BOOKING, COMPLETE_BOOKING } from '@/graphql/bookings';

export const useMyBookings = (status) => useQuery({
    queryKey: queryKeys.bookings.list(status || 'ALL'),
    queryFn: () => gqlRequest(MY_BOOKINGS, status ? { status } : {}).then((d) => d.myBookings),
});

export const useBooking = (id) => useQuery({
    queryKey: queryKeys.bookings.detail(id),
    queryFn: () => gqlRequest(BOOKING, { id }).then((d) => d.booking),
    enabled: !!id,
});

export const useRebookDue = () => useQuery({
    queryKey: queryKeys.bookings.rebookDue(),
    queryFn: () => gqlRequest(REBOOK_DUE).then((d) => d.rebookDue),
});

function useInvalidateBookingData() {
    const queryClient = useQueryClient();
    return () => {
        queryClient.invalidateQueries({ queryKey: queryKeys.bookings.all });
        queryClient.invalidateQueries({ queryKey: queryKeys.catalog.availability() });
        queryClient.invalidateQueries({ queryKey: queryKeys.reminders.all });
        queryClient.invalidateQueries({ queryKey: queryKeys.notifications.all });
    };
}

export function useCreateBooking() {
    const queryClient = useQueryClient();
    const invalidate = useInvalidateBookingData();
    return useMutation({
        mutationFn: (input) => gqlRequest(CREATE_BOOKING, { input }).then((d) => d.createBooking),
        onSuccess: (booking) => {
            queryClient.setQueryData(queryKeys.bookings.detail(booking.id), booking);
            invalidate();
        },
    });
}

export function useCancelBooking() {
    const invalidate = useInvalidateBookingData();
    return useMutation({
        mutationFn: (id) => gqlRequest(CANCEL_BOOKING, { id }).then((d) => d.cancelBooking),
        onSuccess: invalidate,
    });
}

export function useCompleteBooking() {
    const invalidate = useInvalidateBookingData();
    return useMutation({
        mutationFn: (id) => gqlRequest(COMPLETE_BOOKING, { id }).then((d) => d.completeBooking),
        onSuccess: invalidate,
    });
}
