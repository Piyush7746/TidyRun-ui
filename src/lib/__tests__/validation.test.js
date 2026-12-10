import { describe, it, expect } from 'vitest';
import {
    isValidPhone, isValidPostalCode, isValidCardNumber, isValidExpiry, NAME_PATTERN, validate,
    signUpSchema, profileSchema, contactSchema, addressSchema, phoneSchema, vehicleSchema, cardSchema, promoCodeSchema,
} from '@/lib/validation';

describe('isValidPhone', () => {
    it.each(['(709) 555-0123', '709-555-0123', '7095550123', '+1 709 555 0123', '1-709-555-0123'])('accepts %s', (v) => {
        expect(isValidPhone(v)).toBe(true);
    });
    it.each(['555-0123', '(109) 555-0123', '709 155 0123', '709-555-01234', 'call me', '709 555 abcd', ''])('rejects %s', (v) => {
        expect(isValidPhone(v)).toBe(false);
    });
});

describe('isValidPostalCode', () => {
    it.each(['A1C 1G9', 'a1c1g9', 'K1A-0B1'])('accepts %s', (v) => expect(isValidPostalCode(v)).toBe(true));
    it.each(['12345', 'A1C 1G', 'D1C 1G9', 'A1C 1G9X'])('rejects %s', (v) => expect(isValidPostalCode(v)).toBe(false));
});

describe('isValidCardNumber (Luhn)', () => {
    it('accepts the Stripe test card', () => expect(isValidCardNumber('4242 4242 4242 4242')).toBe(true));
    it('rejects a wrong checksum and short numbers', () => {
        expect(isValidCardNumber('4242 4242 4242 4241')).toBe(false);
        expect(isValidCardNumber('4242')).toBe(false);
    });
});

describe('isValidExpiry', () => {
    const now = new Date(2026, 11, 10); // Dec 10, 2026
    it('accepts this month and future months', () => {
        expect(isValidExpiry('12 / 26', now)).toBe(true);
        expect(isValidExpiry('08/28', now)).toBe(true);
        expect(isValidExpiry('01/2030', now)).toBe(true);
    });
    it('rejects past dates and bad months', () => {
        expect(isValidExpiry('11 / 26', now)).toBe(false);
        expect(isValidExpiry('13 / 28', now)).toBe(false);
        expect(isValidExpiry('0828', now)).toBe(false);
    });
});

describe('NAME_PATTERN', () => {
    it.each(["Piyush Singh", "Mary-Jane O'Neil", 'José Álvarez', 'J. R. Smith'])('accepts %s', (v) => expect(NAME_PATTERN.test(v)).toBe(true));
    it.each(['R2D2', '<script>', '-Bob', '  '])('rejects %s', (v) => expect(NAME_PATTERN.test(v)).toBe(false));
});

describe('signUpSchema', () => {
    const valid = { fullName: 'Piyush Singh', email: 'p@example.com', password: 'secret12', confirmPassword: 'secret12' };

    it('accepts a valid sign-up', () => expect(validate(signUpSchema, valid).ok).toBe(true));

    it('flags mismatched passwords on confirmPassword', () => {
        expect(validate(signUpSchema, { ...valid, confirmPassword: 'nope' }).errors).toEqual({ confirmPassword: "Passwords don't match." });
    });

    it('requires 8+ characters with a letter and a number', () => {
        expect(validate(signUpSchema, { ...valid, password: 'short1', confirmPassword: 'short1' }).errors.password).toMatch(/at least 8/);
        expect(validate(signUpSchema, { ...valid, password: 'lettersonly', confirmPassword: 'lettersonly' }).errors.password).toMatch(/number/);
        expect(validate(signUpSchema, { ...valid, password: '12345678', confirmPassword: '12345678' }).errors.password).toMatch(/letter/);
    });

    it('rejects a bad email and a name with digits', () => {
        const { errors } = validate(signUpSchema, { ...valid, email: 'x@', fullName: 'R2D2' });
        expect(errors.email).toMatch(/valid email/);
        expect(errors.fullName).toMatch(/letters/);
    });
});

describe('profileSchema', () => {
    it('allows an empty name and avatar URL', () => {
        expect(validate(profileSchema, { fullName: '', avatarUrl: '', homeProvince: 'NL' }).ok).toBe(true);
    });
    it('rejects a non-http avatar URL, bad name and unknown province', () => {
        const { errors } = validate(profileSchema, { fullName: 'X1', avatarUrl: 'javascript:alert(1)', homeProvince: 'XX' });
        expect(errors.avatarUrl).toMatch(/http/);
        expect(errors.fullName).toMatch(/letters/);
        expect(errors.homeProvince).toBe('Pick a province.');
    });
});

describe('contactSchema', () => {
    const valid = { topic: 'Other', name: 'Sam Ryan', email: 'sam@example.com', phone: '', details: '', message: 'Hello there' };
    it('phone is optional but must be valid when given', () => {
        expect(validate(contactSchema, valid).ok).toBe(true);
        expect(validate(contactSchema, { ...valid, phone: '12345' }).errors.phone).toMatch(/10-digit/);
    });
});

describe('addressSchema', () => {
    const valid = { label: 'Home', line1: '45 Duckworth St', city: "St. John's", province: 'NL', postalCode: 'A1C 1G9' };
    it('accepts a valid address and an empty postal code', () => {
        expect(validate(addressSchema, valid).ok).toBe(true);
        expect(validate(addressSchema, { ...valid, postalCode: '' }).ok).toBe(true);
    });
    it('rejects a bad postal code, numeric city and empty label', () => {
        const { errors } = validate(addressSchema, { ...valid, postalCode: '12345', city: '123', label: '' });
        expect(Object.keys(errors).sort()).toEqual(['city', 'label', 'postalCode']);
    });
});

describe('phoneSchema / vehicleSchema', () => {
    it('validates phone numbers', () => {
        expect(validate(phoneSchema, { number: '(709) 555-0123', type: 'Primary' }).ok).toBe(true);
        expect(validate(phoneSchema, { number: '555', type: 'Primary' }).errors.number).toMatch(/10-digit/);
    });
    it('validates vehicle year, make and model', () => {
        expect(validate(vehicleSchema, { year: '2022', make: 'Toyota', model: 'RAV4', type: 'SUV' }).ok).toBe(true);
        expect(validate(vehicleSchema, { year: '', make: 'Ford', model: 'F-150', type: 'Pickup Truck' }).ok).toBe(true);
        const { errors } = validate(vehicleSchema, { year: '1890', make: '', model: '<b>', type: 'Boat' });
        expect(Object.keys(errors).sort()).toEqual(['make', 'model', 'type', 'year']);
    });
});

describe('cardSchema / promoCodeSchema', () => {
    it('validates a card', () => {
        expect(validate(cardSchema, { name: 'Piyush Singh', number: '4242 4242 4242 4242', exp: '08 / 30', cvc: '123' }).ok).toBe(true);
        const { errors } = validate(cardSchema, { name: '', number: '1234', exp: '01 / 20', cvc: '12' });
        expect(Object.keys(errors).sort()).toEqual(['cvc', 'exp', 'name', 'number']);
    });
    it('checks promo code format', () => {
        expect(promoCodeSchema.safeParse('WELCOME10').success).toBe(true);
        expect(promoCodeSchema.safeParse('WE').success).toBe(false);
        expect(promoCodeSchema.safeParse('NO SPACES').success).toBe(false);
    });
});
