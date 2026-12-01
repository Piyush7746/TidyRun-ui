'use client';

import { useState } from 'react';
import { ApolloProvider } from '@apollo/client/react';
import { makeApolloClient } from './client';

export function ApolloWrapper({ children }) {
    // One client per browser session
    const [client] = useState(makeApolloClient);
    return <ApolloProvider client={client}>{children}</ApolloProvider>;
}
