import Link from 'next/link';
import { Button } from '@/components/ui';

/** Signed-out right side of the desktop header. */
export function HeaderGuestActions() {
    return (
        <div className="flex items-center gap-2.5">
            <Link href="/login" className="px-3.5 py-2 font-semibold">Sign in</Link>
            <Button href="/services" size="sm" className="px-4">Get a quote</Button>
        </div>
    );
}
