import { Suspense } from 'react';
import { LoadingBlock } from '@/components/ui';

/** Centers an auth screen; Suspense because the screens read ?next= (useSearchParams). */
export function AuthPageFrame({ children }) {
    return (
        <div className="flex justify-center md:pt-8">
            <Suspense fallback={<LoadingBlock />}>{children}</Suspense>
        </div>
    );
}
