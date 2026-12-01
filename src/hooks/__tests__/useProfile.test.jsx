import { describe, it, expect, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

vi.mock('@/lib/graphql/client', () => ({
    gqlRequest: vi.fn().mockResolvedValue({
        me: { id: 'u1', email: 'test@example.com' },
        myProfile: { id: 'u1', fullName: 'Test User', avatarUrl: null },
    }),
}));

import { useMyProfile } from '@/hooks/useProfile';

const wrapper = ({ children }) => {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
};

describe('useMyProfile', () => {
    it('returns profile data from the GraphQL API', async () => {
        const { result } = renderHook(() => useMyProfile(), { wrapper });
        await waitFor(() => expect(result.current.isSuccess).toBe(true));
        expect(result.current.data.me.email).toBe('test@example.com');
        expect(result.current.data.myProfile.fullName).toBe('Test User');
    });
});
