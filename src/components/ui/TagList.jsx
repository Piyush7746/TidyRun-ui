/** Row of static rounded tags (service areas). */
export function TagList({ items }) {
    return (
        <div className="flex flex-wrap gap-2">
            {items.map((item) => (
                <span key={item} className="rounded-full border border-line-strong bg-white px-3.5 py-2 text-sm font-semibold">{item}</span>
            ))}
        </div>
    );
}
