import { GRAPHQL_URL } from '@/config/api';

// Plain fetch-based GraphQL call for Server Components (graphql-request is used in the browser).
// Throws the first GraphQL error message so callers can catch / show it.
export async function fetchGql(query, variables, { token, signal } = {}) {
    const res = await fetch(GRAPHQL_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ query, variables }),
        signal,
    });
    const json = await res.json().catch(() => ({}));
    if (json.errors?.length) {
        const err = new Error(json.errors[0].message);
        err.code = json.errors[0].extensions?.code;
        throw err;
    }
    if (!res.ok) throw new Error(`API request failed (${res.status})`);
    return json.data;
}
