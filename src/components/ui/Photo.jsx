import Image from 'next/image';
import { cx } from '@/lib/format';

/** Remote photo with a striped placeholder behind it (and when there's no photo at all). */
export function Photo({ src, alt = '', className, sizes = '(max-width: 768px) 100vw, 400px', priority, label }) {
    return (
        <div className={cx('placeholder-stripes relative overflow-hidden', className)}>
            {src ? (
                <Image src={src} alt={alt} fill sizes={sizes} priority={priority} unoptimized className="object-cover" />
            ) : (
                label && <span className="absolute inset-0 flex items-center justify-center p-3 text-center font-mono text-xs text-mute">{label}</span>
            )}
        </div>
    );
}

const THUMB = { sm: 'h-12 w-12 rounded-lg', md: 'h-14 w-14 rounded-xl', lg: 'h-16 w-16 rounded-xl' };
const THUMB_PX = { sm: '48px', md: '56px', lg: '64px' };

/** Small square photo used in list rows and cards. */
export function Thumbnail({ src, label, size = 'lg' }) {
    return <Photo src={src} label={label} alt="" className={cx('flex-none', THUMB[size])} sizes={THUMB_PX[size]} />;
}
