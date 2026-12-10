export const APP_NAME = 'TidyRun';

// Route identities known at build time (generateStaticParams). The data for each
// comes from the API; these only list which pages to prerender.
export const SERVICE_SLUGS = ['house-cleaning', 'car-detailing', 'dump-run'];
export const PRODUCT_IDS = ['cap', 'beanie', 'hoodie', 'crew'];

export const CATEGORY_BY_SLUG = { 'house-cleaning': 'house', 'car-detailing': 'car', 'dump-run': 'junk' };
export const SLUG_BY_CATEGORY = { house: 'house-cleaning', car: 'car-detailing', junk: 'dump-run' };

export const SERVICE_WORD = { house: 'deep cleaning', car: 'car detailing', junk: 'dump run' };

export const PROVINCES =['NL', 'NS', 'NB', 'PE', 'ON', 'QC', 'AB', 'BC'];
export const VEHICLE_TYPES = ['Sedan', 'SUV', 'Pickup Truck', 'Van'];
export const PHONE_TYPES = ['Primary', 'Secondary', 'Work'];

export const BOOKING_STEPS = [
    { key: 'configure', label: 'Service', path: '' },
    { key: 'location', label: 'Location', path: '/location' },
    { key: 'schedule', label: 'Schedule', path: '/schedule' },
    { key: 'review', label: 'Review', path: '/review' },
    { key: 'payment', label: 'Payment', path: '/payment' },
];

export const HOW_IT_WORKS = [
    { n: '01', t: 'Configure & see the price', d: 'Pick your property, vehicle or load size. The total — with HST — updates as you go.' },
    { n: '02', t: 'Choose a time that works', d: 'Real availability for the next two weeks. Pay securely by card or PayPal.' },
    { n: '03', t: "Get reminded when it's time", d: "We'll nudge you 30, 60 or 90 days later — rebook in one tap." },
];

export const ABOUT_VALUES = [
    { n: '01', t: 'Upfront pricing', d: 'See the full price — tax included — before you book. No surprises at the door.' },
    { n: '02', t: 'Vetted, insured crews', d: 'Background-checked, trained and fully insured local teams.' },
    { n: '03', t: '48-hour guarantee', d: "Not happy? We'll come back and make it right, free, within 48 hours." },
];

export const SERVICE_AREAS = [
    "St. John's", 'Mount Pearl', 'Paradise', 'Conception Bay South', 'Torbay',
    "Portugal Cove–St. Philip's", 'Logy Bay–Middle Cove–Outer Cove', 'Flatrock',
];

export const CONTACT_INFO = [
    { k: 'Phone', v: '(709) 555-0100' },
    { k: 'Email', v: 'hello@tidyrun.ca' },
    { k: 'Hours', v: 'Mon–Sat · 8:00 AM – 6:00 PM' },
    { k: 'Based in', v: "St. John's, NL" },
];

export const CONTACT_TOPICS = ['Booking question', 'Request an estimate', 'Fleet / commercial', 'Care plans', 'Merch order', 'Other'];

export const IMAGES = {
    hero: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=70',
    winter: 'https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=900&q=70',
    team: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=900&q=70',
};

// Routes that need a signed-in user (checked optimistically in proxy.js)
export const PROTECTED_PATHS = [/^\/dashboard/, /^\/bookings/, /^\/profile/, /^\/inbox/, /^\/book\/[^/]+\/.+/, /^\/shop\/orders/];
