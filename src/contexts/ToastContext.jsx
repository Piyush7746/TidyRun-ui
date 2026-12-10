'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const ToastContext = createContext(() => { });

export function ToastProvider({ children }) {
    const [message, setMessage] = useState(null);
    const timer = useRef(null);

    const toast = useCallback((msg) => {
        clearTimeout(timer.current);
        setMessage(msg);
        timer.current = setTimeout(() => setMessage(null), 2600);
    }, []);

    useEffect(() => () => clearTimeout(timer.current), []);

    return (
        <ToastContext.Provider value={toast}>
            {children}
            <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-4 md:bottom-7">
                {message && (
                    <div className="rounded-xl bg-ink px-4 py-3 text-sm font-medium text-white shadow-lg">{message}</div>
                )}
            </div>
        </ToastContext.Provider>
    );
}

export const useToast = () => useContext(ToastContext);
