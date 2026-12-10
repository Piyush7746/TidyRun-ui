import { Eyebrow } from './Typography';

/** Stacked label / value / optional detail (contact details, invoice parties). */
export function InfoItem({ label, value, detail }) {
    return (
        <div className="flex flex-col">
            <Eyebrow>{label}</Eyebrow>
            <span className="font-semibold">{value}</span>
            {detail && <span className="text-sm text-mute">{detail}</span>}
        </div>
    );
}
