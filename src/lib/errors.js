// Turns any error shape (string, Error, graphql-request ClientError) into a user-facing message.
export function errorMessage(error) {
    if (!error) return '';
    if (typeof error === 'string') return error;
    return error.response?.errors?.[0]?.message || error.message || 'Something went wrong.';
}
