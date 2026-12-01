import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
import { SetContextLink } from '@apollo/client/link/context';
import { GRAPHQL_URL } from '@/config/api';
import { createClient as createSupabaseClient } from '@/lib/supabase/client';

// Attaches the current Supabase access token to every GraphQL request.
const authLink = new SetContextLink(async (prevContext) => {
    const supabase = createSupabaseClient();
    const { data: { session } } = await supabase.auth.getSession();
    return {
        headers: {
            ...prevContext.headers,
            ...(session?.access_token ? { authorization: `Bearer ${session.access_token}` } : {}),
        },
    };
});

export function makeApolloClient() {
    return new ApolloClient({
        link: authLink.concat(new HttpLink({ uri: GRAPHQL_URL })),
        cache: new InMemoryCache(),
    });
}
