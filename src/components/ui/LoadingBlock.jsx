import { cx } from '@/lib/format';
import { Spinner } from './Spinner';

export function LoadingBlock({ label = 'Loading…', className }) {
    return (
        <div className={cx('flex items-center justify-center gap-2 py-10 text-mute', className)} role="status">
            <Spinner /> {label}
        </div>
    );
}
