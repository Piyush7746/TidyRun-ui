'use client';

import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { useQueryClient } from '@tanstack/react-query';
import { API_BASE_URL } from '@/config/api';
import { queryKeys } from '@/lib/react-query/queryKeys';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

// Listens for the API's Socket.IO events and refreshes the affected queries.
export function RealtimeBridge() {
    const { session } = useAuth();
    const queryClient = useQueryClient();
    const toast = useToast();
    const token = session?.access_token;

    useEffect(() => {
        if (!token) return undefined;
        const socket = io(API_BASE_URL, { auth: { token }, transports: ['websocket', 'polling'] });
        socket.on('notification', (n) => {
            queryClient.invalidateQueries({ queryKey: queryKeys.notifications.all });
            if (n?.kind === 'rebook') toast(n.title);
        });
        socket.on('booking:updated', () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.bookings.all });
        });
        return () => socket.disconnect();
    }, [token, queryClient, toast]);

    return null;
}
