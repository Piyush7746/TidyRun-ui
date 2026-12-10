import { QueryProvider } from '@/lib/react-query/QueryProvider';
import { AuthProvider } from './AuthContext';
import { CartProvider } from './CartContext';
import { ToastProvider } from './ToastContext';
import { RealtimeBridge } from './RealtimeBridge';

/** Every app-wide provider, in dependency order. */
export function AppProviders({ children }) {
    return (
        <QueryProvider>
            <AuthProvider>
                <ToastProvider>
                    <CartProvider>
                        <RealtimeBridge />
                        {children}
                    </CartProvider>
                </ToastProvider>
            </AuthProvider>
        </QueryProvider>
    );
}
