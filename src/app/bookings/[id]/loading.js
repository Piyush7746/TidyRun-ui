import { LoadingBlock } from '@/components/ui';

// Suspense boundary for the dynamic [id] segment (params are request-time data).
export default function Loading() {
    return <LoadingBlock />;
}
