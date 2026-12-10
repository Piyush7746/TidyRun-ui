import { PROVINCES, VEHICLE_TYPES, PHONE_TYPES } from '@/constants';
import { addressSchema, phoneSchema, vehicleSchema } from '@/lib/validation';

// What each saved-record form looks like, how it's validated, and how its values map to the API input.
export const RECORD_SPECS = {
    address: {
        title: 'address',
        schema: addressSchema,
        fields: [
            { name: 'label', label: 'Label', placeholder: 'Home, Cottage, Office…', maxLength: 60 },
            { name: 'line1', label: 'Street address', placeholder: '45 Duckworth St', autoComplete: 'address-line1', maxLength: 200 },
            { name: 'city', label: 'City', placeholder: "St. John's", autoComplete: 'address-level2', maxLength: 80 },
            { name: 'postalCode', label: 'Postal code (optional)', placeholder: 'A1C 1G9', autoComplete: 'postal-code', maxLength: 7 },
        ],
        choice: { name: 'province', label: 'Province (sets tax rate)', options: PROVINCES },
        empty: { label: '', line1: '', city: "St. John's", province: 'NL', postalCode: '' },
        toInput: (f) => ({ label: f.label, line1: f.line1, city: f.city, province: f.province, postalCode: f.postalCode.toUpperCase() }),
    },
    phone: {
        title: 'phone number',
        schema: phoneSchema,
        fields: [{ name: 'number', label: 'Phone number', placeholder: '(709) 555-0123', type: 'tel', inputMode: 'tel', autoComplete: 'tel', maxLength: 20 }],
        choice: { name: 'type', label: 'Type', options: PHONE_TYPES },
        empty: { number: '', type: 'Primary' },
        toInput: (f) => ({ number: f.number, type: f.type }),
    },
    vehicle: {
        title: 'vehicle',
        schema: vehicleSchema,
        fields: [
            { name: 'year', label: 'Year (optional)', placeholder: '2022', inputMode: 'numeric', maxLength: 4 },
            { name: 'make', label: 'Make', placeholder: 'Toyota', maxLength: 40 },
            { name: 'model', label: 'Model', placeholder: 'Corolla', maxLength: 40 },
        ],
        choice: { name: 'type', label: 'Vehicle type (adjusts detailing price)', options: VEHICLE_TYPES },
        empty: { year: '', make: '', model: '', type: 'Sedan' },
        toInput: (f) => ({ year: f.year ? Number(f.year) : null, make: f.make, model: f.model, type: f.type }),
    },
};
