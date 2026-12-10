import { gql } from 'graphql-request';

const SETTINGS_FIELDS = `
    defaultDays
    services { category serviceName setting effectiveDays nextText }
    channels { push email inApp }
`;

export const REMINDER_SETTINGS = gql`
    query ReminderSettings {
        reminderSettings { ${SETTINGS_FIELDS} }
    }
`;

export const UPDATE_REMINDER_SETTINGS = gql`
    mutation UpdateReminderSettings($input: ReminderSettingsInput!) {
        updateReminderSettings(input: $input) { ${SETTINGS_FIELDS} }
    }
`;

export const SET_SERVICE_REMINDER = gql`
    mutation SetServiceReminder($category: String!, $setting: String!) {
        setServiceReminder(category: $category, setting: $setting) { ${SETTINGS_FIELDS} }
    }
`;

export const NOTIFICATIONS = gql`
    query Notifications {
        notifications { id kind title body bookingId read createdAt }
    }
`;

export const UNREAD_COUNT = gql`
    query UnreadCount {
        unreadNotificationCount
    }
`;

export const MARK_NOTIFICATION_READ = gql`
    mutation MarkNotificationRead($id: ID!) {
        markNotificationRead(id: $id) { id read }
    }
`;

export const MARK_ALL_READ = gql`
    mutation MarkAllRead {
        markAllNotificationsRead
    }
`;
