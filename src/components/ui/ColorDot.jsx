/** Small colour circle (product colours). */
export function ColorDot({ name, hex, size = 'sm' }) {
    const cls = size === 'sm' ? 'h-3.5 w-3.5' : 'block h-full w-full';
    return <span title={name} className={`${cls} rounded-full border border-black/10`} style={{ background: hex }} />;
}
