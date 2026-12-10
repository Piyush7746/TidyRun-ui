import { Card, LinkRow } from '@/components/ui';

/** Settings shortcuts under the profile. */
export function AccountLinksCard({ reminderText, carePlanText }) {
    return (
        <Card className="flex flex-col divide-y divide-line px-5">
            <LinkRow href="/profile/reminders" label="Rebook reminders" value={reminderText} />
            <LinkRow label="Payment methods" value="Card or PayPal at checkout (demo)" />
            <LinkRow href="/plans" label="Care plan" value={carePlanText} />
            <LinkRow href="/shop" label="Shop merch" />
            <LinkRow href="/about" label="About us" />
            <LinkRow href="/contact" label="Contact us" />
        </Card>
    );
}
