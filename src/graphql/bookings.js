import { gql } from 'graphql-request';

export const BOOKING_FIELDS = `
    id
    reference
    category
    serviceName
    image
    summary
    config
    status
    scheduledDate
    slot
    whenText
    addressId
    addressText
    province
    phone
    vehicleId
    vehicleText
    notes
    lines { label amount }
    subtotal
    tax
    total
    taxLabel
    promoCode
    paymentMethod
    completedAt
    createdAt
    reminder { cadence daysSince daysLeft dueOn text }
`;

export const MY_BOOKINGS = gql`
    query MyBookings($status: BookingStatus) {
        myBookings(status: $status) { ${BOOKING_FIELDS} }
    }
`;

export const BOOKING = gql`
    query Booking($id: ID!) {
        booking(id: $id) { ${BOOKING_FIELDS} }
    }
`;

export const REBOOK_DUE = gql`
    query RebookDue {
        rebookDue { ${BOOKING_FIELDS} }
    }
`;

export const CREATE_BOOKING = gql`
    mutation CreateBooking($input: CreateBookingInput!) {
        createBooking(input: $input) { ${BOOKING_FIELDS} }
    }
`;

export const CANCEL_BOOKING = gql`
    mutation CancelBooking($id: ID!) {
        cancelBooking(id: $id) { id status }
    }
`;

export const COMPLETE_BOOKING = gql`
    mutation CompleteBooking($id: ID!) {
        completeBooking(id: $id) { id status completedAt }
    }
`;
