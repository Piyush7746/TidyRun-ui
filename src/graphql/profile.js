import { gql } from 'graphql-request';

export const MY_PROFILE = gql`
    query MyProfile {
        me {
            id
            email
        }
        myProfile {
            id
            fullName
            avatarUrl
        }
    }
`;

export const UPDATE_PROFILE = gql`
    mutation UpdateProfile($input: UpdateProfileInput!) {
        updateProfile(input: $input) {
            id
            fullName
            avatarUrl
        }
    }
`;
