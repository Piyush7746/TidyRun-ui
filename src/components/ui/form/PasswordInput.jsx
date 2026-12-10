'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Input } from './Input';

/** Password input with a show/hide toggle. */
export function PasswordInput(props) {
    const [visible, setVisible] = useState(false);
    const Icon = visible ? EyeOff : Eye;
    return (
        <div className="relative">
            <Input {...props} type={visible ? 'text' : 'password'} className="pr-11" />
            <button
                type="button"
                onClick={() => setVisible((v) => !v)}
                aria-label={visible ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-mute hover:text-ink"
            >
                <Icon className="h-4 w-4" />
            </button>
        </div>
    );
}
