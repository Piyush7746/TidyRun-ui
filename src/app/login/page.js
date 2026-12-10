import { AuthPageFrame } from '@/components/auth/AuthPageFrame';
import { SignInScreen } from './SignInScreen';

export const metadata = { title: 'Sign in' };

export default function LoginPage() {
    return <AuthPageFrame><SignInScreen /></AuthPageFrame>;
}
