// Heading copy for the auth screens: booking-flow visitors see booking-specific wording.
export const authCopy = (mode, inBookingFlow) => {
    const signup = mode === 'signup';
    if (inBookingFlow) {
        return {
            title: signup ? 'Create an account to book' : 'Sign in to continue',
            subtitle: "We'll save your addresses and vehicles for next time.",
        };
    }
    return { title: signup ? 'Create your account' : 'Welcome back', subtitle: 'Book and manage home & auto care.' };
};
