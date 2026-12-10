import { gql } from 'graphql-request';

const ORDER_FIELDS = `
    id
    reference
    lines { label amount }
    subtotal
    shipping
    tax
    total
    taxLabel
    fulfillment
    paymentMethod
    note
    createdAt
`;

export const ORDER_QUOTE = gql`
    query OrderQuote($input: OrderQuoteInput!) {
        orderQuote(input: $input) { lines { label amount } subtotal shipping tax total taxLabel }
    }
`;

export const PLACE_ORDER = gql`
    mutation PlaceOrder($input: PlaceOrderInput!) {
        placeOrder(input: $input) { ${ORDER_FIELDS} }
    }
`;

export const ORDER = gql`
    query Order($id: ID!) {
        order(id: $id) { ${ORDER_FIELDS} }
    }
`;

export const SUBMIT_CONTACT = gql`
    mutation SubmitContact($input: ContactInput!) {
        submitContact(input: $input) { ticket }
    }
`;
