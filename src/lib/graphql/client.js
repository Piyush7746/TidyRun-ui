import { GraphQLClient } from 'graphql-request';
import { GRAPHQL_URL } from '@/config/api';
import { createClient as createSupabaseClient } from '@/lib/supabase/client';

const client = new GraphQLClient(GRAPHQL_URL);

// Sends a GraphQL operation to TidyRun-API with the current Supabase access token.
// Use this as the queryFn / mutationFn inside TanStack Query hooks.
export async function gqlRequest(document, variables) {
    const supabase = createSupabaseClient();
    const { data: { session } } = await supabase.auth.getSession();

    return client.request({
        document,
        variables,
        requestHeaders: session?.access_token
            ? { authorization: `Bearer ${session.access_token}` }
            : {},
    });
}
