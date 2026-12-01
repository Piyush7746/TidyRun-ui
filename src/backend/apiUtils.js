import { API_URL } from '@/config/api';
import { createClient } from '@/lib/supabase/client';

// Fetch wrapper for the TidyRun API that attaches the Supabase access token.
export async function apiRequest(path, { method = 'GET', body, headers = {} } = {}) {
    const supabase = createClient();
    const { data: { session } } = await supabase.auth.getSession();

    const res = await fetch(`${API_URL}${path}`, {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}),
            ...headers,
        },
        body: body ? JSON.stringify(body) : undefined,
    });

    const data = await res.json().catch(() => null);
    if (!res.ok) {
        throw new Error(data?.error || `Request failed with status ${res.status}`);
    }
    return data;
}
