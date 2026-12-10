import { Button, MessageScreen } from '@/components/ui';

export default function NotFound() {
    return (
        <MessageScreen title="We couldn't find that page" body="It may have moved, or the link is out of date.">
            <Button href="/">Go home</Button>
            <Button href="/services" variant="secondary">See services</Button>
        </MessageScreen>
    );
}
