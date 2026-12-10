import { BrandMark } from './BrandMark';

/** The brand tile used in the logo, invoice and notification preview. */
export function LogoMark({ size = 'md' }) {
    return <BrandMark size={size === 'lg' ? 36 : 28} className="flex-none" />;
}
