import { Card } from '@/components/ui';
import { LogoMark } from '@/components/layout/LogoMark';

/** Mock push notification showing what a reminder will look like. */
export function NotificationPreview({ title, body }) {
    return (
        <Card tone="muted" padding="sm" className="flex items-start gap-3">
            <LogoMark size="lg" />
            <div className="flex flex-1 flex-col">
                <div className="flex justify-between text-xs text-mute"><span className="font-semibold uppercase tracking-wide">TidyRun · Preview</span><span>now</span></div>
                <b>{title}</b>
                <span className="text-sm">{body}</span>
            </div>
        </Card>
    );
}
