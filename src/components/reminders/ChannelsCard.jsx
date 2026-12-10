import { Card, Switch } from '@/components/ui';

/** Push / email / in-app toggles. `onChange(key, on)`. */
export function ChannelsCard({ channels, email, onChange }) {
    return (
        <Card className="flex flex-col divide-y divide-line px-5">
            <h3 className="py-3 font-bold">Channels</h3>
            <Switch label="Push notifications" description="On your phone (via the in-app socket for now)" checked={channels.push} onChange={(v) => onChange('push', v)} />
            <Switch label="Email" description={email} checked={channels.email} onChange={(v) => onChange('email', v)} />
            <Switch label="In-app inbox" description="Shown on your home screen" checked={channels.inApp} onChange={(v) => onChange('inApp', v)} />
        </Card>
    );
}
