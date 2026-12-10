import { gql } from 'graphql-request';

export const SERVICE_FIELDS = `
    key
    slug
    name
    short
    fromPrice
    description
    includes
    image
`;

export const SERVICES = gql`
    query Services {
        services { ${SERVICE_FIELDS} }
    }
`;

export const SERVICE = gql`
    query Service($slug: String!) {
        service(slug: $slug) { ${SERVICE_FIELDS} options }
    }
`;

export const TAX_RATES = gql`
    query TaxRates {
        taxRates { code name type rate label }
    }
`;

export const CARE_PLANS = gql`
    query CarePlans {
        carePlans { key name monthlyPrice tagline perks discountPercent popular }
    }
`;

export const PRODUCT_FIELDS = `
    id
    name
    kind
    price
    image
    description
    colors { name hex }
    sizes
`;

export const PRODUCTS = gql`
    query Products {
        products { ${PRODUCT_FIELDS} }
    }
`;

export const PRODUCT = gql`
    query Product($id: ID!) {
        product(id: $id) { ${PRODUCT_FIELDS} }
    }
`;

export const QUOTE = gql`
    query Quote($input: QuoteInput!) {
        quote(input: $input) {
            category
            config
            lines { label amount }
            subtotal
            tax
            total
            province
            taxLabel
            summary
            duration
            promoApplied
            promoMessage
        }
    }
`;

export const AVAILABILITY = gql`
    query Availability($days: Int) {
        availability(days: $days) {
            date
            dow
            day
            month
            label
            closed
            slots { time label available }
        }
    }
`;

export const CHECK_PROMO = gql`
    query CheckPromo($code: String!) {
        checkPromo(code: $code) { valid code percentOff message }
    }
`;
