// Money like the demo: $1,234.50 and −$10.00 for discounts.
export const money = (n) => {
    const v = Number(n) || 0;
    const s = Math.abs(v).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return `${v < 0 ? '−' : ''}$${s}`;
};

export const wholeMoney = (n) => `$${Math.round(Number(n) || 0)}`;

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// 'YYYY-MM-DD' or ISO timestamp → 'Nov 19, 2026'
export const formatDate = (value) => {
    if (!value) return '';
    const iso = String(value).slice(0, 10);
    const [y, m, d] = iso.split('-').map(Number);
    return `${MON[m - 1]} ${d}, ${y}`;
};

export const relativeTime = (value) => {
    const then = new Date(value).getTime();
    const mins = Math.round((Date.now() - then) / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins} min ago`;
    const hrs = Math.round(mins / 60);
    if (hrs < 24) return `${hrs} hr${hrs > 1 ? 's' : ''} ago`;
    return formatDate(value);
};

export const firstName = (fullName, email) => (fullName?.trim().split(/\s+/)[0]) || email?.split('@')[0] || 'there';

export const initials = (fullName, email) => {
    const parts = (fullName || '').trim().split(/\s+/).filter(Boolean);
    if (parts.length) return parts.slice(0, 2).map((p) => p[0].toUpperCase()).join('');
    return (email?.[0] || '?').toUpperCase();
};

export const cx = (...c) => c.filter(Boolean).join(' ');

// Vehicle size multiplier → "base price" / "+25%"; `noun` names what it applies to.
export const sizeMultiplierText = (m, noun = 'price') =>
    (m === 1 ? `base ${noun}` : `+${Math.round((m - 1) * 100)}%${noun === 'price' ? '' : ` ${noun}`}`);

export const addressLine = (a) => `${a.line1}, ${a.city} ${a.province} ${a.postalCode}`.trim();

// Next monthly renewal date for a plan started on `since`.
export const renewsOn = (since) => {
    if (!since) return '';
    const d = new Date(since);
    const now = new Date();
    const next = new Date(now.getFullYear(), now.getMonth(), d.getDate());
    if (next <= now) next.setMonth(next.getMonth() + 1);
    return formatDate(next.toISOString());
};
