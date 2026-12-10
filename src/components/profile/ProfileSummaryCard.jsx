import { Avatar, Badge, Button, Card } from '@/components/ui';

/** Avatar, name, email and home region, with an Edit button. */
export function ProfileSummaryCard({ profile, email, onEdit }) {
    return (
        <Card padding="md" className="flex flex-wrap items-center gap-4">
            <Avatar src={profile?.avatarUrl} name={profile?.fullName} email={email} />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="font-display text-xl font-bold">{profile?.fullName || 'Add your name'}</span>
                <span className="truncate text-sm text-mute">{email}</span>
                {profile?.homeTax && <Badge tone="neutral" className="self-start">Home region: {profile.homeTax.name} · {profile.homeTax.label}</Badge>}
            </div>
            <Button variant="secondary" size="sm" onClick={onEdit}>Edit profile</Button>
        </Card>
    );
}
