import Link from 'next/link';
import { LogoMark } from './LogoMark';

export function Logo({ href = '/' }) {
    return (
        <Link href={href} className="flex items-center gap-2" aria-label="TidyRun home">
            <LogoMark />
            <span className="font-display text-xl font-bold tracking-[-0.02em]">TidyRun</span>
        </Link>
    );
}
