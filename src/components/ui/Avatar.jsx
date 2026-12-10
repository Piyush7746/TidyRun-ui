import { cx, initials } from '@/lib/format';

const SIZES = { sm: 'h-9 w-9 text-sm', md: 'h-14 w-14 text-xl', lg: 'h-20 w-20 text-2xl' };

/** Round avatar: the photo when `src` is set, otherwise initials from the name/email. */
export function Avatar({ src, name, email, size = 'md', className }) {
    const cls = cx('flex flex-none items-center justify-center overflow-hidden rounded-full bg-accent-soft font-display font-bold text-accent-dark', SIZES[size], className);
    if (src) {
        // Avatar URLs can point at any host, so a plain <img> avoids next/image domain config.
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={src} alt="" className={cx(cls, 'object-cover')} />;
    }
    return <span className={cls} aria-hidden="true">{initials(name, email)}</span>;
}
