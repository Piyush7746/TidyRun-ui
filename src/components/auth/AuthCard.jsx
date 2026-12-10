import { Card } from '@/components/ui';

/** The centered card every auth screen sits in. */
export function AuthCard({ title, subtitle, children }) {
    return (
        <Card padding="none" className="flex w-full max-w-[420px] flex-col gap-3.5 p-[26px]">
            <div className="flex flex-col gap-1">
                <h1 className="font-display text-[26px] font-bold tracking-[-0.02em]">{title}</h1>
                {subtitle && <p className="text-sm text-mute">{subtitle}</p>}
            </div>
            {children}
        </Card>
    );
}
