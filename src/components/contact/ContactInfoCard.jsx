import { Card, InfoItem } from '@/components/ui';

export function ContactInfoCard({ items }) {
    return (
        <Card padding="lg" className="flex flex-[1_1_240px] flex-col gap-3">
            {items.map((c) => <InfoItem key={c.k} label={c.k} value={c.v} />)}
        </Card>
    );
}
