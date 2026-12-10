'use client';

import { createContext, useCallback, useContext, useMemo } from 'react';
import { useStoredValue } from '@/lib/browserStore';

const CartContext = createContext(null);
const STORAGE_KEY = 'tidyrun:cart';
const EMPTY = [];

// Merch cart, kept in localStorage so it survives reloads (and syncs across tabs).
// Prices always come from the API at checkout.
export function CartProvider({ children }) {
    const [stored, setItems, ready] = useStoredValue('local', STORAGE_KEY, EMPTY);
    const items = Array.isArray(stored) ? stored : EMPTY;

    const add = useCallback(({ productId, color, size, qty }) => {
        const key = `${productId}|${color}|${size}`;
        setItems((list) => {
            const i = list.findIndex((x) => x.key === key);
            if (i < 0) return [...list, { key, productId, color, size, qty }];
            const copy = [...list];
            copy[i] = { ...copy[i], qty: Math.min(10, copy[i].qty + qty) };
            return copy;
        });
    }, [setItems]);

    const setQty = useCallback((key, qty) => setItems((list) => list.map((x) => (x.key === key ? { ...x, qty } : x))), [setItems]);
    const remove = useCallback((key) => setItems((list) => list.filter((x) => x.key !== key)), [setItems]);
    const clear = useCallback(() => setItems([]), [setItems]);

    const value = useMemo(() => ({
        items, ready, add, setQty, remove, clear,
        count: items.reduce((n, x) => n + x.qty, 0),
    }), [items, ready, add, setQty, remove, clear]);

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used within a CartProvider');
    return ctx;
}
