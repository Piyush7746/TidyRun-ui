// Form validation (zod). The API re-checks everything with the same rules
// (TidyRun-API/lib/validators.js); these give instant, friendly messages.
import { z } from 'zod';
import { PROVINCES, VEHICLE_TYPES, PHONE_TYPES } from '@/constants';

// ---------------------------------------------------------------- plain checks (also unit-tested)

/** Letters (any language), spaces, apostrophes, hyphens and periods; must start with a letter. */
export const NAME_PATTERN = /^\p{L}[\p{L}\p{M}' .-]*$/u;

/** Canadian / US number: 10 digits, or 11 starting with 1; area code and exchange can't start with 0/1. */
export function isValidPhone(value) {
    const raw = String(value || '').trim();
    if (!/^\+?[\d\s().-]+$/.test(raw)) return false;
    let digits = raw.replace(/\D/g, '');
    if (digits.length === 11 && digits.startsWith('1')) digits = digits.slice(1);
    return digits.length === 10 && /^[2-9]\d{2}[2-9]\d{6}$/.test(digits);
}

/** Canadian postal code: A1A 1A1 (space or dash optional). */
export const isValidPostalCode = (value) => /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z][ -]?\d[ABCEGHJ-NPRSTV-Z]\d$/i.test(String(value || '').trim());

/** Luhn checksum for card numbers (13–19 digits). */
export function isValidCardNumber(value) {
    const digits = String(value || '').replace(/[\s-]/g, '');
    if (!/^\d{13,19}$/.test(digits)) return false;
    let sum = 0;
    for (let i = 0; i < digits.length; i++) {
        let d = Number(digits[digits.length - 1 - i]);
        if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
        sum += d;
    }
    return sum % 10 === 0;
}

/** "MM / YY" or "MM/YYYY" that isn't in the past. */
export function isValidExpiry(value, now = new Date()) {
    const m = String(value || '').replace(/\s/g, '').match(/^(\d{2})\/(\d{2}|\d{4})$/);
    if (!m) return false;
    const month = Number(m[1]);
    const year = m[2].length === 2 ? 2000 + Number(m[2]) : Number(m[2]);
    if (month < 1 || month > 12) return false;
    return new Date(year, month, 1) > now; // valid through the end of that month
}

// ---------------------------------------------------------------- reusable field rules

const nameField = (label = 'name') => z.string().trim()
    .min(2, `Enter your ${label} (at least 2 letters).`)
    .max(100, 'That name is too long.')
    .regex(NAME_PATTERN, 'Use letters, spaces, apostrophes or hyphens only.');

const email = z.string().trim()
    .min(1, 'Enter your email.')
    .max(254, 'That email is too long.')
    .email('Enter a valid email, like name@example.com.');

const PHONE_MESSAGE = 'Enter a valid 10-digit phone number, like (709) 555-0123.';
const phone = z.string().trim().min(1, 'Enter a phone number.').refine(isValidPhone, PHONE_MESSAGE);
const optionalPhone = z.string().trim().refine((v) => !v || isValidPhone(v), PHONE_MESSAGE);

const newPassword = z.string()
    .min(8, 'Password must be at least 8 characters.')
    .max(72, 'Password must be 72 characters or fewer.')
    .regex(/[A-Za-z]/, 'Password needs at least one letter.')
    .regex(/\d/, 'Password needs at least one number.');

const optionalUrl = z.string().trim().max(500, 'That link is too long.').refine(
    (v) => !v || /^https?:\/\/[^\s]+\.[^\s]+$/i.test(v),
    'Use a full link starting with http:// or https://',
);

const currentYear = new Date().getFullYear();

// ---------------------------------------------------------------- form schemas

export const signInSchema = z.object({
    email,
    password: z.string().min(1, 'Enter your password.'),
});

export const signUpSchema = z.object({
    fullName: nameField('full name'),
    email,
    password: newPassword,
    confirmPassword: z.string().min(1, 'Confirm your password.'),
}).refine((v) => v.password === v.confirmPassword, { path: ['confirmPassword'], message: "Passwords don't match." });

export const profileSchema = z.object({
    fullName: z.string().trim().refine(
        (v) => v === '' || (v.length >= 2 && v.length <= 100 && NAME_PATTERN.test(v)),
        'Use 2–100 letters, spaces, apostrophes or hyphens.',
    ),
    avatarUrl: optionalUrl,
    homeProvince: z.enum(PROVINCES, { message: 'Pick a province.' }),
});

export const contactSchema = z.object({
    topic: z.string().min(1, 'Pick a topic.'),
    name: nameField(),
    email,
    phone: optionalPhone,
    details: z.string().trim().max(2000, 'Keep the details under 2,000 characters.'),
    message: z.string().trim().min(5, 'Tell us a little more in the message.').max(5000, 'Keep the message under 5,000 characters.'),
});

export const addressSchema = z.object({
    label: z.string().trim().min(1, 'Give this address a label, like Home.').max(60, 'Keep the label under 60 characters.'),
    line1: z.string().trim().min(3, 'Enter the street address.').max(200, 'That address is too long.')
        .regex(/\p{L}/u, 'Include the street name.'),
    city: z.string().trim().min(2, 'Enter the city.').max(80, 'That city name is too long.')
        .regex(/^\p{L}[\p{L}\p{M}' .–-]*$/u, 'Use letters, spaces, apostrophes or hyphens only.'),
    province: z.enum(PROVINCES, { message: 'Pick a province.' }),
    postalCode: z.string().trim().refine((v) => !v || isValidPostalCode(v), 'Enter a valid postal code, like A1C 1G9.'),
});

export const phoneSchema = z.object({
    number: phone,
    type: z.enum(PHONE_TYPES, { message: 'Pick a type.' }),
});

const makeModel = (label) => z.string().trim()
    .min(1, `Enter the ${label}.`)
    .max(40, `Keep the ${label} under 40 characters.`)
    .regex(/^[\p{L}\d][\p{L}\d .&'-]*$/u, `Use letters and numbers for the ${label}.`);

export const vehicleSchema = z.object({
    year: z.string().trim().refine(
        (v) => v === '' || (/^\d{4}$/.test(v) && Number(v) >= 1950 && Number(v) <= currentYear + 1),
        `Enter a year between 1950 and ${currentYear + 1}.`,
    ),
    make: makeModel('make'),
    model: makeModel('model'),
    type: z.enum(VEHICLE_TYPES, { message: 'Pick a vehicle type.' }),
});

export const cardSchema = z.object({
    name: nameField('name on the card'),
    number: z.string().refine(isValidCardNumber, 'Enter a valid card number.'),
    exp: z.string().refine((v) => isValidExpiry(v), 'Enter a future expiry date as MM / YY.'),
    cvc: z.string().trim().regex(/^\d{3,4}$/, 'CVC is the 3 or 4 digits on the back.'),
});

export const promoCodeSchema = z.string().trim().regex(/^[A-Za-z0-9]{3,20}$/, 'Promo codes are 3–20 letters or numbers.');

/** First error message per top-level field: `{ email: 'Enter a valid email.' }`. */
export function fieldErrors(zodError) {
    const out = {};
    for (const issue of zodError.issues) {
        const key = issue.path[0] ?? '_form';
        if (!(key in out)) out[key] = issue.message;
    }
    return out;
}

/** Validate `values` against `schema`: `{ ok: true, data }` or `{ ok: false, errors }`. */
export function validate(schema, values) {
    const r = schema.safeParse(values);
    return r.success ? { ok: true, data: r.data } : { ok: false, errors: fieldErrors(r.error) };
}
