import { createClient } from '@/lib/supabase/server';
import { fetchGql } from './fetcher';

// GraphQL call from a Server Component on behalf of the signed-in user.
// Reads auth cookies (a Request-time API), so render callers inside <Suspense>.
export async function serverGql(query, variables) {
    const supabase = await createClient();
    const { data: { session } } = await supabase.auth.getSession();
    return fetchGql(query, variables, { token: session?.access_token });
}
