'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { gqlRequest } from '@/lib/graphql/client';
import { queryKeys } from '@/lib/react-query/queryKeys';
import {
    REMINDER_SETTINGS, UPDATE_REMINDER_SETTINGS, SET_SERVICE_REMINDER,
    NOTIFICATIONS, UNREAD_COUNT, MARK_NOTIFICATION_READ, MARK_ALL_READ,
} from '@/graphql/reminders';

export const useReminderSettings = (opts = {}) => useQuery({
    queryKey: queryKeys.reminders.settings(),
    queryFn: () => gqlRequest(REMINDER_SETTINGS).then((d) => d.reminderSettings),
    ...opts,
});

function useSettingsMutation(document, field) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (variables) => gqlRequest(document, variables).then((d) => d[field]),
        onSuccess: (settings) => {
            queryClient.setQueryData(queryKeys.reminders.settings(), settings);
            queryClient.invalidateQueries({ queryKey: queryKeys.bookings.all });
        },
    });
}

export const useUpdateReminderSettings = () => useSettingsMutation(UPDATE_REMINDER_SETTINGS, 'updateReminderSettings');
export const useSetServiceReminder = () => useSettingsMutation(SET_SERVICE_REMINDER, 'setServiceReminder');

export const useNotifications = () => useQuery({
    queryKey: queryKeys.notifications.list(),
    queryFn: () => gqlRequest(NOTIFICATIONS).then((d) => d.notifications),
});

export const useUnreadCount = ({ enabled = true } = {}) => useQuery({
    queryKey: queryKeys.notifications.unread(),
    queryFn: () => gqlRequest(UNREAD_COUNT).then((d) => d.unreadNotificationCount),
    enabled,
    refetchInterval: 5 * 60 * 1000,
});

export function useMarkRead() {
    const queryClient = useQueryClient();
    const invalidate = () => queryClient.invalidateQueries({ queryKey: queryKeys.notifications.all });
    const one = useMutation({ mutationFn: (id) => gqlRequest(MARK_NOTIFICATION_READ, { id }), onSuccess: invalidate });
    const all = useMutation({ mutationFn: () => gqlRequest(MARK_ALL_READ), onSuccess: invalidate });
    return { one, all };
}
