import { AuthPageFrame } from '@/components/auth/AuthPageFrame';
import { SignUpScreen } from './SignUpScreen';

export const metadata = { title: 'Create account' };

export default function SignupPage() {
    return <AuthPageFrame><SignUpScreen /></AuthPageFrame>;
}
