// Central place for query keys so invalidation stays consistent.
// Server Components prefetch with these same keys (see app/dashboard/page.js).
export const queryKeys = {
    profile: {
        all: ['profile'],
        me: () => ['profile', 'me'],
    },
    account: {
        all: ['account'],
        addresses: () => ['account', 'addresses'],
        phones: () => ['account', 'phones'],
        vehicles: () => ['account', 'vehicles'],
    },
    catalog: {
        quote: (input) => ['catalog', 'quote', input],
        availability: () => ['catalog', 'availability'],
        orderQuote: (input) => ['catalog', 'orderQuote', input],
    },
    bookings: {
        all: ['bookings'],
        list: (status = 'ALL') => ['bookings', 'list', status],
        detail: (id) => ['bookings', 'detail', id],
        rebookDue: () => ['bookings', 'rebookDue'],
    },
    reminders: {
        all: ['reminders'],
        settings: () => ['reminders', 'settings'],
    },
    notifications: {
        all: ['notifications'],
        list: () => ['notifications', 'list'],
        unread: () => ['notifications', 'unread'],
    },
    orders: {
        detail: (id) => ['orders', id],
    },
};
