import { useId } from 'react';

/**
 * TidyRun brand mark: blue tile, white "T" with speed lines (run) and a gold sparkle (tidy).
 * Same artwork as src/app/icon.svg (the favicon), so the tab and the header match.
 */
export function BrandMark({ size = 28, className }) {
    const gradient = `tr-bg-${useId().replace(/:/g, '')}`;
    return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
            <defs>
                <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#1877C9" />
                    <stop offset="1" stopColor="#04509A" />
                </linearGradient>
            </defs>
            <rect width="64" height="64" rx="15" fill={`url(#${gradient})`} />
            <g fill="#fff">
                <rect x="22" y="15" width="28" height="9" rx="4.5" />
                <rect x="31.5" y="15" width="9" height="35" rx="4.5" />
            </g>
            <g stroke="#fff" strokeLinecap="round" strokeWidth="3.2">
                <line x1="9" y1="19.5" x2="16" y2="19.5" opacity=".9" />
                <line x1="13" y1="30" x2="26" y2="30" opacity=".6" />
                <line x1="16" y1="40" x2="26" y2="40" opacity=".35" />
            </g>
            <path fill="#FFD45C" d="M52 6c.7 3.6 2.4 5.3 6 6-3.6.7-5.3 2.4-6 6-.7-3.6-2.4-5.3-6-6 3.6-.7 5.3-2.4 6-6z" />
        </svg>
    );
}
