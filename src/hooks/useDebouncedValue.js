'use client';

import { useEffect, useState } from 'react';

// Returns `value` after it has stopped changing for `delay` ms (compared by JSON).
export function useDebouncedValue(value, delay = 200) {
    const [debounced, setDebounced] = useState(value);
    const serialized = JSON.stringify(value);
    useEffect(() => {
        const t = setTimeout(() => setDebounced(JSON.parse(serialized)), delay);
        return () => clearTimeout(t);
    }, [serialized, delay]);
    return debounced;
}
