import { Card } from './Card';

/** "01 / title / description" card (how it works, company values). */
export function NumberedCard({ number, title, description }) {
    return (
        <Card padding="md" className="flex flex-col gap-2">
            <span className="font-display text-[30px] font-bold text-accent">{number}</span>
            <b>{title}</b>
            <span className="text-sm leading-[1.45] text-mute">{description}</span>
        </Card>
    );
}

/** Responsive grid of NumberedCards from `[{ n, t, d }]`. */
export function NumberedCardGrid({ items }) {
    return (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-4">
            {items.map((i) => <NumberedCard key={i.n} number={i.n} title={i.t} description={i.d} />)}
        </div>
    );
}
