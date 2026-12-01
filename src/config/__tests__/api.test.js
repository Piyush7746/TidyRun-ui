import { describe, it, expect } from 'vitest';
import { API_URL } from '@/config/api';

describe('API_URL', () => {
    it('ends with /api', () => {
        expect(API_URL.endsWith('/api')).toBe(true);
    });
});
