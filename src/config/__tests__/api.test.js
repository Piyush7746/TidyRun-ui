import { describe, it, expect } from 'vitest';
import { GRAPHQL_URL, API_BASE_URL } from '@/config/api';

describe('api config', () => {
    it('points at the /graphql endpoint', () => {
        expect(GRAPHQL_URL.endsWith('/graphql')).toBe(true);
        expect(API_BASE_URL.endsWith('/graphql')).toBe(false);
    });
});
