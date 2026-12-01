// Central place for query keys so invalidation stays consistent.
export const queryKeys = {
    profile: {
        all: ['profile'],
        me: () => ['profile', 'me'],
    },
};
