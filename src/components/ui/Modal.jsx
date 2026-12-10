'use client';

import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

/** Accessible <dialog> modal. Children only mount while open, so forms start fresh. */
export function Modal({ open, onClose, title, children }) {
    const ref = useRef(null);
    useEffect(() => {
        const d = ref.current;
        if (!d) return;
        if (open && !d.open) d.showModal();
        if (!open && d.open) d.close();
    }, [open]);
    return (
        <dialog
            ref={ref}
            onClose={onClose}
            onClick={(e) => { if (e.target === ref.current) onClose(); }}
            className="m-auto w-[min(440px,calc(100vw-32px))] rounded-2xl border border-line p-0 backdrop:bg-black/40"
        >
            {open && (
                <div className="flex flex-col gap-4 p-6">
                    <div className="flex items-center justify-between">
                        <h2 className="font-display text-xl font-bold">{title}</h2>
                        <button type="button" aria-label="Close" onClick={onClose} className="rounded-lg p-1 hover:bg-panel"><X className="h-5 w-5" /></button>
                    </div>
                    {children}
                </div>
            )}
        </dialog>
    );
}
