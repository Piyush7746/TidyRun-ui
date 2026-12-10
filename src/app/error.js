'use client';

import { Button, MessageScreen } from '@/components/ui';

export default function Error({ error, reset }) {
    const apiDown = error?.message?.includes('fetch');
    return (
        <MessageScreen title="Something went wrong" body={apiDown ? "We couldn't reach the TidyRun API. Is it running on port 3001?" : 'Please try again.'}>
            <Button onClick={() => reset()}>Try again</Button>
        </MessageScreen>
    );
}
