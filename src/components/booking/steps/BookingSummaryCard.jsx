import { SectionCard } from '@/components/ui';

export function BookingSummaryCard({ summary, whenText }) {
    return (
        <SectionCard title="Summary">
            <p className="font-semibold">{summary}</p>
            <p className="text-mute">{whenText}</p>
        </SectionCard>
    );
}
