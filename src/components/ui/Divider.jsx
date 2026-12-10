/** Horizontal rule with an optional centered label ("or"). */
export function Divider({ label }) {
    if (!label) return <hr className="border-line" />;
    return (
        <div className="flex items-center gap-3 text-sm text-mute">
            <span className="h-px flex-1 bg-line" />{label}<span className="h-px flex-1 bg-line" />
        </div>
    );
}
