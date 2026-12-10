/** Dashed "+ Add a …" tile that sits at the end of an OptionGrid. */
export function AddTile({ onClick, children }) {
    return (
        <button type="button" onClick={onClick} className="rounded-xl border border-dashed border-line-strong p-3.5 text-left font-semibold text-accent hover:bg-accent-soft">
            + {children}
        </button>
    );
}
