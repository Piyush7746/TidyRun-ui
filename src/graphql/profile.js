import { gql } from 'graphql-request';

const PROFILE_FIELDS = `
    id
    fullName
    avatarUrl
    homeProvince
    homeTax { code name type rate label }
    carePlan { key name monthlyPrice discountPercent }
    carePlanSince
`;

export const MY_PROFILE = gql`
    query MyProfile {
        me {
            id
            email
        }
        myProfile { ${PROFILE_FIELDS} }
    }
`;

export const UPDATE_PROFILE = gql`
    mutation UpdateProfile($input: UpdateProfileInput!) {
        updateProfile(input: $input) { ${PROFILE_FIELDS} }
    }
`;

export const SUBSCRIBE_CARE_PLAN = gql`
    mutation SubscribeCarePlan($key: String!) {
        subscribeCarePlan(key: $key) { ${PROFILE_FIELDS} }
    }
`;

export const CANCEL_CARE_PLAN = gql`
    mutation CancelCarePlan {
        cancelCarePlan { ${PROFILE_FIELDS} }
    }
`;

const ADDRESS_FIELDS = 'id label line1 city province postalCode isDefault taxLabel';
const PHONE_FIELDS = 'id number type';
const VEHICLE_FIELDS = 'id year make model type sizeMultiplier displayName';

export const MY_ADDRESSES = gql`query MyAddresses { myAddresses { ${ADDRESS_FIELDS} } }`;
export const MY_PHONES = gql`query MyPhones { myPhones { ${PHONE_FIELDS} } }`;
export const MY_VEHICLES = gql`query MyVehicles { myVehicles { ${VEHICLE_FIELDS} } }`;

export const ADD_ADDRESS = gql`mutation AddAddress($input: AddressInput!) { addAddress(input: $input) { ${ADDRESS_FIELDS} } }`;
export const UPDATE_ADDRESS = gql`mutation UpdateAddress($id: ID!, $input: AddressInput!) { updateAddress(id: $id, input: $input) { ${ADDRESS_FIELDS} } }`;
export const DELETE_ADDRESS = gql`mutation DeleteAddress($id: ID!) { deleteAddress(id: $id) }`;

export const ADD_PHONE = gql`mutation AddPhone($input: PhoneInput!) { addPhone(input: $input) { ${PHONE_FIELDS} } }`;
export const UPDATE_PHONE = gql`mutation UpdatePhone($id: ID!, $input: PhoneInput!) { updatePhone(id: $id, input: $input) { ${PHONE_FIELDS} } }`;
export const DELETE_PHONE = gql`mutation DeletePhone($id: ID!) { deletePhone(id: $id) }`;

export const ADD_VEHICLE = gql`mutation AddVehicle($input: VehicleInput!) { addVehicle(input: $input) { ${VEHICLE_FIELDS} } }`;
export const UPDATE_VEHICLE = gql`mutation UpdateVehicle($id: ID!, $input: VehicleInput!) { updateVehicle(id: $id, input: $input) { ${VEHICLE_FIELDS} } }`;
export const DELETE_VEHICLE = gql`mutation DeleteVehicle($id: ID!) { deleteVehicle(id: $id) }`;
