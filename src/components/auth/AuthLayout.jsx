import { Divider } from '@/components/ui';
import { AuthCard } from './AuthCard';
import { AuthModeTabs } from './AuthModeTabs';
import { GoogleButton } from './GoogleButton';

/** Card + mode tabs + Google button + "or" divider, with the email form as children. */
export function AuthLayout({ mode, next, title, subtitle, onGoogle, children }) {
    return (
        <AuthCard title={title} subtitle={subtitle}>
            <AuthModeTabs mode={mode} next={next} />
            <GoogleButton onClick={onGoogle} />
            <Divider label="or" />
            {children}
        </AuthCard>
    );
}
