'use client';

// JSON values in localStorage / sessionStorage exposed through useSyncExternalStore,
// so components read them without setState-in-effect and without hydration mismatches
// (the server snapshot is `undefined` = "not read yet").
import { useCallback, useSyncExternalStore } from 'react';

const listeners = new Set();
const cache = new Map(); // `${area}:${key}` -> { raw, value }

const storageFor = (area) => (area === 'session' ? window.sessionStorage : window.localStorage);
const notify = () => listeners.forEach((l) => l());

function subscribe(listener) {
    listeners.add(listener);
    const onStorage = () => listener();
    window.addEventListener('storage', onStorage); // other tabs (localStorage)
    return () => {
        listeners.delete(listener);
        window.removeEventListener('storage', onStorage);
    };
}

// Returns the parsed value, or null when missing / unreadable. Cached by raw string so
// the snapshot is referentially stable between renders.
export function readStored(area, key) {
    let raw = null;
    try { raw = storageFor(area).getItem(key); } catch { /* private mode etc. */ }
    const id = `${area}:${key}`;
    const hit = cache.get(id);
    if (hit && hit.raw === raw) return hit.value;
    let value = null;
    try { value = raw == null ? null : JSON.parse(raw); } catch { value = null; }
    cache.set(id, { raw, value });
    return value;
}

export function writeStored(area, key, value) {
    try { storageFor(area).setItem(key, JSON.stringify(value)); } catch { /* ignore quota / private mode */ }
    notify();
}

/**
 * [value, setValue, hydrated]. `fallback` must be referentially stable (useMemo / module const).
 * setValue accepts a value or an updater; updaters always see the latest stored value.
 */
export function useStoredValue(area, key, fallback) {
    const snap = useSyncExternalStore(subscribe, () => readStored(area, key), () => undefined);
    const hydrated = snap !== undefined;
    const value = snap ?? fallback;
    const setValue = useCallback((next) => {
        const current = readStored(area, key) ?? fallback;
        writeStored(area, key, typeof next === 'function' ? next(current) : next);
    }, [area, key, fallback]);
    return [value, setValue, hydrated];
}
