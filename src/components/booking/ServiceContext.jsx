'use client';

import { createContext, useContext } from 'react';

// The service (with configurator options) fetched on the server by app/book/[slug]/layout.js.
const ServiceContext = createContext(null);

export function ServiceProvider({ service, children }) {
    return <ServiceContext.Provider value={service}>{children}</ServiceContext.Provider>;
}

export function useService() {
    const s = useContext(ServiceContext);
    if (!s) throw new Error('useService must be used inside the booking layout');
    return s;
}
